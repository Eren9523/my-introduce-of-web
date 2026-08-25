import { getUserFromRequest, jsonResponse } from "./_auth";

export interface Env {
  DB: any;
}

export const onRequestOptions = async () => {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
};

export const onRequestGet = async (context: { env: Env }) => {
  try {
    // Ensure table exists
    await context.env.DB.prepare(`
      CREATE TABLE IF NOT EXISTS site_settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `).run();

    const row = await context.env.DB.prepare(
      "SELECT value, updated_at FROM site_settings WHERE key = 'profile_data'"
    ).first();

    if (row && row.value) {
      try {
        const parsed = JSON.parse(row.value);
        return jsonResponse({
          success: true,
          profile: parsed,
          updated_at: row.updated_at
        });
      } catch (e) {
        return jsonResponse({ success: true, profile: null });
      }
    }

    return jsonResponse({ success: true, profile: null });
  } catch (err: any) {
    console.error("Error fetching profile from DB:", err);
    return jsonResponse({ error: err.message || "Failed to fetch profile" }, 500);
  }
};

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    const user = await getUserFromRequest(context.request, context.env.DB);
    
    // Check if user is admin
    const isAdmin = user && (user.role === 'admin' || user.username === 'eren9523');
    if (!isAdmin) {
      return jsonResponse({ error: "权限不足：仅管理员可以修改全站展示信息" }, 403);
    }

    const body = await context.request.json() as any;
    if (!body || typeof body !== 'object') {
      return jsonResponse({ error: "无效的资料数据" }, 400);
    }

    // Ensure table exists
    await context.env.DB.prepare(`
      CREATE TABLE IF NOT EXISTS site_settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `).run();

    const jsonString = JSON.stringify(body);

    await context.env.DB.prepare(`
      INSERT INTO site_settings (key, value, updated_at) 
      VALUES ('profile_data', ?, CURRENT_TIMESTAMP)
      ON CONFLICT(key) DO UPDATE SET 
        value = excluded.value, 
        updated_at = CURRENT_TIMESTAMP
    `).bind(jsonString).run();

    return jsonResponse({
      success: true,
      message: "资料已成功同步至云端数据库并在全网生效",
      profile: body
    });
  } catch (err: any) {
    console.error("Error saving profile to DB:", err);
    return jsonResponse({ error: err.message || "Failed to save profile" }, 500);
  }
};

export const onRequestPut = onRequestPost;
