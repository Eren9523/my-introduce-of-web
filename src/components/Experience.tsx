import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, Edit3, X, Plus, Trash2, Save, MoveUp, MoveDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProfile } from '../context/ProfileContext';
import { Experience as ExperienceType } from '../constants';

export default function Experience() {
  const { isAdmin } = useAuth();
  const { profile, updateExperiences } = useProfile();

  const [isExpModalOpen, setIsExpModalOpen] = useState(false);
  const [expList, setExpList] = useState<ExperienceType[]>(profile.experiences);

  const handleOpenModal = () => {
    setExpList(JSON.parse(JSON.stringify(profile.experiences)));
    setIsExpModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateExperiences(expList);
    setIsExpModalOpen(false);
  };

  const handleAddExperience = () => {
    setExpList([
      {
        company: '新公司名称',
        role: '职位名称 (部门)',
        period: '2026.01 - 2026.06',
        description: ['负责核心业务及项目的日常推进与效果优化。']
      },
      ...expList
    ]);
  };

  const handleRemoveExperience = (index: number) => {
    const updated = [...expList];
    updated.splice(index, 1);
    setExpList(updated);
  };

  const handleAddDescriptionItem = (expIdx: number) => {
    const updated = [...expList];
    updated[expIdx].description.push('新增工作内容说明');
    setExpList(updated);
  };

  const handleRemoveDescriptionItem = (expIdx: number, descIdx: number) => {
    const updated = [...expList];
    updated[expIdx].description.splice(descIdx, 1);
    setExpList(updated);
  };

  return (
    <section id="experience" className="py-24 bg-transparent">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex items-center justify-between gap-4 mb-16">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <Briefcase className="w-6 h-6" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">工作与实习经历</h2>
          </div>

          {isAdmin && (
            <button
              onClick={handleOpenModal}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 text-xs font-bold rounded-xl border border-indigo-200 transition-colors shadow-sm"
            >
              <Edit3 className="w-3.5 h-3.5" />
              编辑实习与工作经历
            </button>
          )}
        </div>

        <div className="space-y-12 relative before:absolute before:left-0 md:before:left-1/2 before:top-0 before:bottom-0 before:w-px before:bg-slate-200">
          {profile.experiences.map((exp, index) => (
            <motion.div
              key={exp.company + exp.period + index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative flex flex-col md:flex-row gap-8 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Dot mapping to the line */}
              <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 bg-white border-2 border-indigo-500 rounded-full -translate-x-[7px] z-10 hidden md:block" />

              <div className="md:w-1/2 space-y-4">
                <div className={`p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow ${
                  index % 2 === 0 ? 'md:text-right' : 'md:text-left'
                }`}>
                  <span className="inline-block text-sm font-semibold text-indigo-600 mb-2 px-3 py-1 bg-indigo-50 rounded-full">
                    {exp.period}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900">{exp.company}</h3>
                  <p className="text-slate-500 font-medium mb-4">{exp.role}</p>
                  <ul className={`space-y-2 text-slate-600 ${
                    index % 2 === 0 ? 'md:items-end' : 'md:items-start'
                  } flex flex-col`}>
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 leading-relaxed text-sm text-slate-600">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Edit Experience Modal */}
      <AnimatePresence>
        {isAdmin && isExpModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-3xl bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-indigo-600" />
                  管理与编辑工作/实习经历
                </h3>
                <button
                  onClick={() => setIsExpModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-6">
                <div className="space-y-6">
                  {expList.map((exp, expIdx) => (
                    <div key={expIdx} className="p-5 bg-slate-50 rounded-2xl border border-slate-200 relative">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                          经历 #{expIdx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveExperience(expIdx)}
                          className="text-rose-500 hover:text-rose-700 text-xs font-bold flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          删除本条经历
                        </button>
                      </div>

                      <div className="grid grid-cols-3 gap-3 mb-3">
                        <div className="col-span-1">
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">公司/机构名称</label>
                          <input
                            type="text"
                            value={exp.company}
                            onChange={(e) => {
                              const updated = [...expList];
                              updated[expIdx].company = e.target.value;
                              setExpList(updated);
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg font-bold"
                          />
                        </div>
                        <div className="col-span-1">
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">职位/角色</label>
                          <input
                            type="text"
                            value={exp.role}
                            onChange={(e) => {
                              const updated = [...expList];
                              updated[expIdx].role = e.target.value;
                              setExpList(updated);
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                          />
                        </div>
                        <div className="col-span-1">
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">任职起止时间</label>
                          <input
                            type="text"
                            value={exp.period}
                            onChange={(e) => {
                              const updated = [...expList];
                              updated[expIdx].period = e.target.value;
                              setExpList(updated);
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-indigo-600 font-semibold"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1.5">经历描述要点 (Bullet Points)</label>
                        <div className="space-y-2 mb-2">
                          {exp.description.map((item, descIdx) => (
                            <div key={descIdx} className="flex gap-2 items-start">
                              <span className="text-xs text-slate-400 mt-2 font-mono">•</span>
                              <textarea
                                rows={2}
                                value={item}
                                onChange={(e) => {
                                  const updated = [...expList];
                                  updated[expIdx].description[descIdx] = e.target.value;
                                  setExpList(updated);
                                }}
                                className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-800"
                              />
                              <button
                                type="button"
                                onClick={() => handleRemoveDescriptionItem(expIdx, descIdx)}
                                className="p-1 text-slate-400 hover:text-rose-500 mt-1"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleAddDescriptionItem(expIdx)}
                          className="text-[11px] font-bold text-indigo-600 hover:underline flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3" />
                          添加一条描述要点
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleAddExperience}
                  className="w-full py-2.5 border-2 border-dashed border-indigo-200 text-indigo-600 rounded-xl text-xs font-bold hover:bg-indigo-50 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  添加一条新的工作/实习经历
                </button>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsExpModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    保存经历列表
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
