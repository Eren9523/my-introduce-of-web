import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { School, Trophy, Calendar, Award as AwardIcon, Edit3, X, Plus, Trash2, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProfile } from '../context/ProfileContext';
import { CampusExperience, Award } from '../constants';

export default function CampusAwards() {
  const { isAdmin } = useAuth();
  const { profile, updateCampusExperiences, updateAwards } = useProfile();

  // Campus Modal State
  const [isCampusModalOpen, setIsCampusModalOpen] = useState(false);
  const [campusList, setCampusList] = useState<CampusExperience[]>(profile.campusExperiences);

  // Awards Modal State
  const [isAwardsModalOpen, setIsAwardsModalOpen] = useState(false);
  const [awardsList, setAwardsList] = useState<Award[]>(profile.awards);

  // Campus Handlers
  const handleOpenCampusModal = () => {
    setCampusList(JSON.parse(JSON.stringify(profile.campusExperiences)));
    setIsCampusModalOpen(true);
  };

  const handleSaveCampus = (e: React.FormEvent) => {
    e.preventDefault();
    updateCampusExperiences(campusList);
    setIsCampusModalOpen(false);
  };

  const handleAddCampus = () => {
    setCampusList([
      ...campusList,
      {
        organization: '学校机构/社团名称',
        role: '职务/角色',
        period: '2025.09 - 至今',
        description: ['负责相关校园活动的组织与策划工作。']
      }
    ]);
  };

  const handleRemoveCampus = (index: number) => {
    const updated = [...campusList];
    updated.splice(index, 1);
    setCampusList(updated);
  };

  const handleAddCampusDesc = (campusIdx: number) => {
    const updated = [...campusList];
    updated[campusIdx].description.push('新增工作内容或职责');
    setCampusList(updated);
  };

  const handleRemoveCampusDesc = (campusIdx: number, descIdx: number) => {
    const updated = [...campusList];
    updated[campusIdx].description.splice(descIdx, 1);
    setCampusList(updated);
  };

  // Awards Handlers
  const handleOpenAwardsModal = () => {
    setAwardsList(JSON.parse(JSON.stringify(profile.awards)));
    setIsAwardsModalOpen(true);
  };

  const handleSaveAwards = (e: React.FormEvent) => {
    e.preventDefault();
    updateAwards(awardsList);
    setIsAwardsModalOpen(false);
  };

  const handleAddAward = () => {
    setAwardsList([
      {
        title: '新奖项/竞赛名称',
        level: '国家级/省级/校级奖项',
        date: '2026.05'
      },
      ...awardsList
    ]);
  };

  const handleRemoveAward = (index: number) => {
    const updated = [...awardsList];
    updated.splice(index, 1);
    setAwardsList(updated);
  };

  return (
    <section id="campus-awards" className="py-24 bg-transparent">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Campus Experience (图五左) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                  <School className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">校园经历</h2>
              </div>
              {isAdmin && (
                <button
                  onClick={handleOpenCampusModal}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-bold rounded-xl border border-blue-200 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  编辑校园经历
                </button>
              )}
            </div>

            <div className="space-y-8">
              {profile.campusExperiences.map((exp, index) => (
                <div key={exp.organization + index} className="relative pl-8 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-slate-100">
                  <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-blue-500" />
                  <div className="space-y-2">
                    <span className="text-sm font-semibold text-blue-600 px-2 py-0.5 bg-blue-50 rounded-md">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900">{exp.organization}</h3>
                    <p className="text-slate-500 font-medium">{exp.role}</p>
                    <ul className="space-y-2 pt-2">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-600 leading-relaxed">
                          <div className="mt-1.5 w-1 h-1 rounded-full bg-slate-300 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Awards (图五右) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-12"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
                  <Trophy className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">获得奖项</h2>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="#honor-wall"
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-amber-500/10 to-indigo-500/10 hover:from-amber-500/20 hover:to-indigo-500/20 text-indigo-700 text-xs font-bold rounded-xl border border-indigo-200/60 transition-all shadow-xs"
                >
                  <Trophy className="w-3.5 h-3.5 text-amber-500" />
                  <span>荣誉墙原件</span>
                </a>
                {isAdmin && (
                  <button
                    onClick={handleOpenAwardsModal}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold rounded-xl border border-amber-200 transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    编辑获得奖项
                  </button>
                )}
              </div>
            </div>

            <div className="grid gap-4">
              {profile.awards.map((award, index) => (
                <motion.div
                  key={award.title + index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  viewport={{ once: true }}
                  className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between group hover:border-amber-200 hover:bg-amber-50/30 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1 p-2 bg-white rounded-xl shadow-sm text-amber-500 group-hover:scale-110 transition-transform">
                      <AwardIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                        {award.title}
                      </h4>
                      <p className="text-sm font-medium text-amber-600">{award.level}</p>
                    </div>
                  </div>
                  <div className="text-right hidden sm:block">
                    <div className="flex items-center gap-1 text-xs font-medium text-slate-400 bg-white px-2 py-1 rounded-lg border border-slate-100 shadow-sm">
                      <Calendar className="w-3 h-3" />
                      {award.date}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="p-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl text-white shadow-lg shadow-indigo-200 overflow-hidden relative">
              <div className="relative z-10">
                <h4 className="font-bold mb-2">不断进取</h4>
                <p className="text-indigo-100 text-sm leading-relaxed">
                  每一次奖项都是过去努力的见证，也是未来探索的动力。我始终保持学习的心态，在实践中不断突破自我。
                </p>
              </div>
              <AwardIcon className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10 rotate-12" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Edit Campus Modal */}
      <AnimatePresence>
        {isAdmin && isCampusModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <School className="w-5 h-5 text-indigo-600" />
                  编辑校园经历
                </h3>
                <button
                  onClick={() => setIsCampusModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveCampus} className="space-y-6">
                <div className="space-y-4">
                  {campusList.map((c, idx) => (
                    <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                          校园经历 #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveCampus(idx)}
                          className="text-rose-500 hover:text-rose-700 text-xs font-bold flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          删除
                        </button>
                      </div>

                      <div className="grid grid-cols-3 gap-3 mb-3">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">组织/机构名称</label>
                          <input
                            type="text"
                            value={c.organization}
                            onChange={(e) => {
                              const updated = [...campusList];
                              updated[idx].organization = e.target.value;
                              setCampusList(updated);
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg font-bold"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">任职身份/角色</label>
                          <input
                            type="text"
                            value={c.role}
                            onChange={(e) => {
                              const updated = [...campusList];
                              updated[idx].role = e.target.value;
                              setCampusList(updated);
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">起止时间</label>
                          <input
                            type="text"
                            value={c.period}
                            onChange={(e) => {
                              const updated = [...campusList];
                              updated[idx].period = e.target.value;
                              setCampusList(updated);
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-blue-600 font-semibold"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1.5">描述要点</label>
                        <div className="space-y-2 mb-2">
                          {c.description.map((item, descIdx) => (
                            <div key={descIdx} className="flex gap-2 items-center">
                              <span className="text-xs text-slate-400">•</span>
                              <input
                                type="text"
                                value={item}
                                onChange={(e) => {
                                  const updated = [...campusList];
                                  updated[idx].description[descIdx] = e.target.value;
                                  setCampusList(updated);
                                }}
                                className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                              />
                              <button
                                type="button"
                                onClick={() => handleRemoveCampusDesc(idx, descIdx)}
                                className="text-slate-400 hover:text-rose-500"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleAddCampusDesc(idx)}
                          className="text-[11px] font-bold text-blue-600 hover:underline flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3" />
                          添加一条描述
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleAddCampus}
                  className="w-full py-2.5 border-2 border-dashed border-blue-200 text-blue-600 rounded-xl text-xs font-bold hover:bg-blue-50 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  添加校园经历
                </button>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsCampusModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    保存校园经历
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Awards Modal */}
      <AnimatePresence>
        {isAdmin && isAwardsModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-600" />
                  编辑获得奖项
                </h3>
                <button
                  onClick={() => setIsAwardsModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveAwards} className="space-y-6">
                <div className="space-y-3">
                  {awardsList.map((a, idx) => (
                    <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                          奖项 #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveAward(idx)}
                          className="text-rose-500 hover:text-rose-700 text-xs font-bold flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          删除
                        </button>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div className="col-span-1">
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">奖项/竞赛名称</label>
                          <input
                            type="text"
                            value={a.title}
                            onChange={(e) => {
                              const updated = [...awardsList];
                              updated[idx].title = e.target.value;
                              setAwardsList(updated);
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg font-bold"
                          />
                        </div>
                        <div className="col-span-1">
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">获奖级别/等级</label>
                          <input
                            type="text"
                            value={a.level}
                            onChange={(e) => {
                              const updated = [...awardsList];
                              updated[idx].level = e.target.value;
                              setAwardsList(updated);
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-amber-700 font-semibold"
                          />
                        </div>
                        <div className="col-span-1">
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">获奖时间 (如 2025.10)</label>
                          <input
                            type="text"
                            value={a.date}
                            onChange={(e) => {
                              const updated = [...awardsList];
                              updated[idx].date = e.target.value;
                              setAwardsList(updated);
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleAddAward}
                  className="w-full py-2.5 border-2 border-dashed border-amber-200 text-amber-700 rounded-xl text-xs font-bold hover:bg-amber-50 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  添加一项新荣誉奖项
                </button>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsAwardsModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white rounded-xl shadow-md flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    保存奖项列表
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
