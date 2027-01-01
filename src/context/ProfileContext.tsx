import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { 
  EXPERIENCES, 
  EDUCATION, 
  CAMPUS_EXPERIENCES, 
  AWARDS, 
  Experience, 
  Education, 
  CampusExperience, 
  Award 
} from '../constants';

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ProfileData {
  statusText: string;
  statusType: 'internship' | 'fulltime' | 'working' | 'school' | 'ready' | 'open' | 'custom';
  heroTitle: string;
  heroGreeting: string;
  heroBio: string;
  heroStats: { value: string; label: string }[];
  aboutBio: string;
  skills: SkillCategory[];
  education: Education[];
  interestTitle: string;
  interestBio: string;
  experiences: Experience[];
  campusExperiences: CampusExperience[];
  awards: Award[];
}

const DEFAULT_SKILLS: SkillCategory[] = [
  { category: '设计类', items: ['PPT', 'PS', '视觉设计'] },
  { category: '数据分析', items: ['SQL', 'SPSS', 'Excel'] },
  { category: '思维与办公', items: ['X-mind', 'Visio', '飞书/钉钉'] },
  { category: '技术栈', items: ['React', 'TypeScript', 'Node.js', 'Python'] }
];

export const DEFAULT_PROFILE_DATA: ProfileData = {
  statusText: '正在寻找全职工作',
  statusType: 'fulltime',
  heroGreeting: '你好，我是',
  heroTitle: '邱鹏',
  heroBio: `中南财经政法大学 2027 届硕士在读。我关注平台运营和用户增长，也喜欢动手做产品，从 AI 写作助手到风电数据分析，再到可以自由探索的 3D 海岛。`,
  heroStats: [
    { value: '自动', label: '实习经历' },
    { value: '自动', label: 'AI 应用' }
  ],
  aboutBio: `我是中南财经政法大学的一名硕士研究生，拥有电子商务专业背景。我的职业路径融合了平台运营、产品策略以及对 AI 技术日益增长的热情。我喜欢通过数据驱动决策，并结合 AI 工具提升业务效率。`,
  skills: DEFAULT_SKILLS,
  education: EDUCATION,
  interestTitle: '兴趣与生活',
  interestBio: `在学习和工作之余，我热爱弹吉他、登山和野外露营。我深信好奇心的力量，并乐于亲手实践——无论是编写代码还是在野外烹饪，都能让我感受到探索的乐趣。`,
  experiences: EXPERIENCES,
  campusExperiences: CAMPUS_EXPERIENCES,
  awards: AWARDS
};

// Migrate only the previous starter copy and published 2026 intro. Leave user edits intact.
function readProfile(data: Partial<ProfileData>): ProfileData {
  const merged = { ...DEFAULT_PROFILE_DATA, ...data };
  if (merged.heroBio === '中南财经政法大学硕士在读，深耕平台运营、用户增长、电商运营及游戏运营/策划领域，同时对 AI 系列产品开发充满热情。目前正积极寻找 2026 年度相关实习机会，期待与您交流。' ||
      merged.heroBio === '27届中南财经政法大学硕士在读，深耕平台运营、用户增长、电商运营及游戏运营/策划领域，同时对 AI 系列产品开发充满热情。目前正积极寻找 2026 年度相关工作机会，期待与您交流。') {
    merged.heroBio = DEFAULT_PROFILE_DATA.heroBio;
  }
  if (merged.heroGreeting === '你好, 我是') merged.heroGreeting = DEFAULT_PROFILE_DATA.heroGreeting;
  merged.heroStats = merged.heroStats.map(stat => {
    if (stat.value === '3+' && stat.label === '实习经历') return DEFAULT_PROFILE_DATA.heroStats[0];
    if (stat.value === '2+' && stat.label === 'AI 落地项目') return DEFAULT_PROFILE_DATA.heroStats[1];
    return stat;
  });
  return merged;
}

const STORAGE_KEY = 'qp_portfolio_profile_data_v1';

interface ProfileContextType {
  profile: ProfileData;
  isLoading: boolean;
  isSyncing: boolean;
  lastSyncedAt: Date | null;
  updateStatus: (statusText: string, statusType?: ProfileData['statusType']) => void;
  updateHero: (data: Partial<Pick<ProfileData, 'heroGreeting' | 'heroTitle' | 'heroBio' | 'heroStats'>>) => void;
  updateAbout: (data: { aboutBio?: string; skills?: SkillCategory[] }) => void;
  updateEducation: (education: Education[]) => void;
  updateInterest: (data: { interestTitle?: string; interestBio?: string }) => void;
  updateExperiences: (experiences: Experience[]) => void;
  updateCampusExperiences: (campusExperiences: CampusExperience[]) => void;
  updateAwards: (awards: Award[]) => void;
  saveProfileDirectly: (newProfile: ProfileData) => Promise<boolean>;
  resetToDefault: () => void;
  refreshFromCloud: () => Promise<void>;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const ProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<ProfileData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return readProfile(parsed);
      }
    } catch (e) {
      console.error('Failed to load profile data from storage', e);
    }
    return DEFAULT_PROFILE_DATA;
  });

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);

  // Fetch initial profile from cloud/database API on mount
  const refreshFromCloud = useCallback(async () => {
    try {
      const res = await fetch('/api/profile');
      if (res.ok) {
        const data = await res.json();
        if (data && data.profile && typeof data.profile === 'object') {
          const merged = readProfile(data.profile);
          setProfile(merged);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
          setLastSyncedAt(new Date());
        }
      }
    } catch (err) {
      console.warn('Could not fetch cloud profile data:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshFromCloud();
  }, [refreshFromCloud]);

  // Sync to database and localStorage
  const saveProfileDirectly = async (newProfile: ProfileData): Promise<boolean> => {
    setProfile(newProfile);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newProfile));
    } catch (e) {
      console.error('Failed to save profile to local storage', e);
    }

    // Sync to Cloud API
    setIsSyncing(true);
    try {
      const token = localStorage.getItem('log_token') || '';
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const res = await fetch('/api/profile', {
        method: 'POST',
        headers,
        body: JSON.stringify(newProfile)
      });

      if (res.ok) {
        setLastSyncedAt(new Date());
        setIsSyncing(false);
        return true;
      }
    } catch (e) {
      console.error('Failed to sync profile to cloud API:', e);
    }
    setIsSyncing(false);
    return false;
  };

  const updateStatus = (statusText: string, statusType?: ProfileData['statusType']) => {
    const updated: ProfileData = {
      ...profile,
      statusText,
      statusType: statusType || profile.statusType
    };
    saveProfileDirectly(updated);
  };

  const updateHero = (data: Partial<Pick<ProfileData, 'heroGreeting' | 'heroTitle' | 'heroBio' | 'heroStats'>>) => {
    const updated: ProfileData = {
      ...profile,
      ...data
    };
    saveProfileDirectly(updated);
  };

  const updateAbout = (data: { aboutBio?: string; skills?: SkillCategory[] }) => {
    const updated: ProfileData = {
      ...profile,
      aboutBio: data.aboutBio !== undefined ? data.aboutBio : profile.aboutBio,
      skills: data.skills !== undefined ? data.skills : profile.skills,
    };
    saveProfileDirectly(updated);
  };

  const updateEducation = (education: Education[]) => {
    const updated: ProfileData = {
      ...profile,
      education
    };
    saveProfileDirectly(updated);
  };

  const updateInterest = (data: { interestTitle?: string; interestBio?: string }) => {
    const updated: ProfileData = {
      ...profile,
      interestTitle: data.interestTitle !== undefined ? data.interestTitle : profile.interestTitle,
      interestBio: data.interestBio !== undefined ? data.interestBio : profile.interestBio,
    };
    saveProfileDirectly(updated);
  };

  const updateExperiences = (experiences: Experience[]) => {
    const updated: ProfileData = {
      ...profile,
      experiences
    };
    saveProfileDirectly(updated);
  };

  const updateCampusExperiences = (campusExperiences: CampusExperience[]) => {
    const updated: ProfileData = {
      ...profile,
      campusExperiences
    };
    saveProfileDirectly(updated);
  };

  const updateAwards = (awards: Award[]) => {
    const updated: ProfileData = {
      ...profile,
      awards
    };
    saveProfileDirectly(updated);
  };

  const resetToDefault = () => {
    saveProfileDirectly(DEFAULT_PROFILE_DATA);
  };

  return (
    <ProfileContext.Provider
      value={{
        profile,
        isLoading,
        isSyncing,
        lastSyncedAt,
        updateStatus,
        updateHero,
        updateAbout,
        updateEducation,
        updateInterest,
        updateExperiences,
        updateCampusExperiences,
        updateAwards,
        saveProfileDirectly,
        resetToDefault,
        refreshFromCloud
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};
