import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, GraduationCap, Star, ExternalLink, Edit3, X, Plus, Trash2, Save, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProfile, SkillCategory } from '../context/ProfileContext';
import { Education } from '../constants';

export default function About() {
  const { isAdmin } = useAuth();
  const { profile, updateAbout, updateEducation, updateInterest } = useProfile();

  // Edit Bio & Skills Modal
  const [isBioModalOpen, setIsBioModalOpen] = useState(false);
  const [bioText, setBioText] = useState(profile.aboutBio);
  const [skillsList, setSkillsList] = useState<SkillCategory[]>(profile.skills);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newSkillInputs, setNewSkillInputs] = useState<Record<number, string>>({});

  // Edit Education Modal
  const [isEduModalOpen, setIsEduModalOpen] = useState(false);
  const [eduList, setEduList] = useState<Education[]>(profile.education);

  // Edit Interest Modal
  const [isInterestModalOpen, setIsInterestModalOpen] = useState(false);
  const [interestTitle, setInterestTitle] = useState(profile.interestTitle);
  const [interestBio, setInterestBio] = useState(profile.interestBio);

  // Open Bio Editor
  const handleOpenBioModal = () => {
    setBioText(profile.aboutBio);
    setSkillsList(JSON.parse(JSON.stringify(profile.skills)));
    setIsBioModalOpen(true);
  };

  // Save Bio & Skills
  const handleSaveBioAndSkills = (e: React.FormEvent) => {
    e.preventDefault();
    updateAbout({
      aboutBio: bioText,
      skills: skillsList
    });
    setIsBioModalOpen(false);
  };

  // Add a skill tag to category
  const handleAddSkillTag = (categoryIndex: number) => {
    const text = (newSkillInputs[categoryIndex] || '').trim();
    if (!text) return;
    const updated = [...skillsList];
    updated[categoryIndex].items.push(text);
    setSkillsList(updated);
    setNewSkillInputs({ ...newSkillInputs, [categoryIndex]: '' });
  };

  // Remove skill tag
  const handleRemoveSkillTag = (categoryIndex: number, tagIndex: number) => {
    const updated = [...skillsList];
    updated[categoryIndex].items.splice(tagIndex, 1);
    setSkillsList(updated);
  };

  // Add new skill category
  const handleAddCategory = () => {
    if (!newCategoryName.trim()) return;
    setSkillsList([...skillsList, { category: newCategoryName.trim(), items: [] }]);
    setNewCategoryName('');
  };

  // Remove category
  const handleRemoveCategory = (catIndex: number) => {
    const updated = [...skillsList];
    updated.splice(catIndex, 1);
    setSkillsList(updated);
  };

  // Open Education Editor
  const handleOpenEduModal = () => {
    setEduList(JSON.parse(JSON.stringify(profile.education)));
    setIsEduModalOpen(true);
  };

  // Save Education
  const handleSaveEducation = (e: React.FormEvent) => {
    e.preventDefault();
    updateEducation(eduList);
    setIsEduModalOpen(false);
  };

  // Add Education item
  const handleAddEduItem = () => {
    setEduList([
      ...eduList,
      {
        school: '新学校名称',
        degree: '硕士/学士',
        major: '专业名称',
        period: '2025.09 - 至今',
        gpa: '3.8/4.0',
        details: ['相关主修课程或研究方向'],
        url: ''
      }
    ]);
  };

  // Remove Education item
  const handleRemoveEduItem = (index: number) => {
    const updated = [...eduList];
    updated.splice(index, 1);
    setEduList(updated);
  };

  // Save Interest
  const handleSaveInterest = (e: React.FormEvent) => {
    e.preventDefault();
    updateInterest({
      interestTitle,
      interestBio
    });
    setIsInterestModalOpen(false);
  };

  return (
    <section id="about" className="py-24 bg-transparent overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left Column: 个人简介 & 核心技能 (图三左) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 relative"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                  <User className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">个人简介</h2>
              </div>
              {isAdmin && (
                <button
                  onClick={handleOpenBioModal}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 text-xs font-bold rounded-xl border border-indigo-200 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  编辑简介与技能
                </button>
              )}
            </div>
            
            <p className="text-lg text-slate-600 leading-relaxed">
              {profile.aboutBio}
            </p>
            
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">核心技能</h3>
              <div className="flex flex-wrap gap-3">
                {profile.skills.map((skill, index) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    viewport={{ once: true }}
                    key={skill.category + index} 
                    className="p-4 bg-slate-50 rounded-xl border border-slate-100 w-full sm:w-[calc(50%-0.75rem)] hover:border-slate-200 transition-all"
                  >
                    <p className="font-bold text-slate-900 mb-2 text-sm">{skill.category}</p>
                    <div className="flex flex-wrap gap-2">
                      {skill.items.map((item, i) => (
                        <span 
                          key={i} 
                          className="text-xs text-slate-600 font-medium px-2 py-1 bg-white border border-slate-200 rounded-md hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: 教育背景 & 兴趣与生活 (图三右) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 relative"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">教育背景</h2>
              </div>
              {isAdmin && (
                <button
                  onClick={handleOpenEduModal}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 text-xs font-bold rounded-xl border border-indigo-200 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  编辑教育经历
                </button>
              )}
            </div>

            <div className="space-y-6">
              {profile.education.map((edu, index) => (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15 }}
                  viewport={{ once: true }}
                  key={edu.school + index} 
                  className="relative pl-6 border-l-2 border-indigo-100 hover:border-indigo-500 transition-colors pb-2"
                >
                   <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white border-2 border-indigo-500" />
                   <p className="text-sm font-semibold text-indigo-600 mb-1">{edu.period}</p>
                   {edu.url ? (
                     <a 
                       href={edu.url} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="group/edu flex items-center gap-1.5"
                     >
                       <h4 className="text-xl font-bold text-slate-900 group-hover/edu:text-indigo-600 transition-colors">
                         {edu.school}
                       </h4>
                       <ExternalLink className="w-4 h-4 text-slate-300 group-hover/edu:text-indigo-600 transition-all opacity-0 group-hover/edu:opacity-100" />
                     </a>
                   ) : (
                     <h4 className="text-xl font-bold text-slate-900">
                       {edu.school}
                     </h4>
                   )}
                   <p className="text-slate-600 font-medium mb-2">{[edu.degree, edu.major, edu.gpa && `GPA ${edu.gpa}`].filter(Boolean).join(' · ')}</p>
                   <div className="flex flex-wrap gap-2">
                     {edu.details.map((detail, i) => (
                       <span key={i} className="text-xs bg-slate-50 text-slate-500 px-3 py-1 rounded-full border border-slate-100 hover:bg-white hover:shadow-sm transition-all">
                         {detail}
                       </span>
                     ))}
                   </div>
                </motion.div>
              ))}
            </div>

            {/* 兴趣与生活卡片 */}
            <div className="p-6 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-2xl text-white relative overflow-hidden group shadow-lg shadow-indigo-100">
               <div className="relative z-10">
                 <div className="flex items-center justify-between mb-2">
                   <div className="flex items-center gap-2">
                     <Star className="w-5 h-5 fill-indigo-400 text-indigo-400" />
                     <h4 className="font-bold text-lg">{profile.interestTitle}</h4>
                   </div>
                   {isAdmin && (
                     <button
                       onClick={() => {
                         setInterestTitle(profile.interestTitle);
                         setInterestBio(profile.interestBio);
                         setIsInterestModalOpen(true);
                       }}
                       className="px-2.5 py-1 bg-white/20 hover:bg-white/30 text-white rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
                     >
                       <Edit3 className="w-3 h-3" />
                       编辑
                     </button>
                   )}
                 </div>
                 <p className="text-indigo-100 text-sm leading-relaxed">
                   {profile.interestBio}
                 </p>
               </div>
               <div className="absolute top-0 right-0 p-8 transform translate-x-4 -translate-y-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                  <Star className="w-24 h-24" />
               </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Modal 1: Edit Bio & Skills */}
      <AnimatePresence>
        {isAdmin && isBioModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Edit3 className="w-5 h-5 text-indigo-600" />
                  编辑个人简介与核心技能
                </h3>
                <button
                  onClick={() => setIsBioModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveBioAndSkills} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">个人简介详细内容</label>
                  <textarea
                    rows={4}
                    value={bioText}
                    onChange={(e) => setBioText(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold text-slate-700">核心技能模块管理</label>
                  </div>

                  <div className="space-y-4">
                    {skillsList.map((cat, catIdx) => (
                      <div key={catIdx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                        <div className="flex items-center justify-between mb-2.5">
                          <input
                            type="text"
                            value={cat.category}
                            onChange={(e) => {
                              const updated = [...skillsList];
                              updated[catIdx].category = e.target.value;
                              setSkillsList(updated);
                            }}
                            className="text-sm font-bold text-slate-900 bg-white px-2 py-1 border border-slate-200 rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveCategory(catIdx)}
                            className="text-rose-500 hover:text-rose-700 p-1 text-xs font-medium flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            删除类别
                          </button>
                        </div>

                        {/* Skill Chips */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          {cat.items.map((item, tagIdx) => (
                            <span
                              key={tagIdx}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 shadow-sm"
                            >
                              {item}
                              <button
                                type="button"
                                onClick={() => handleRemoveSkillTag(catIdx, tagIdx)}
                                className="text-slate-400 hover:text-rose-500"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </span>
                          ))}
                        </div>

                        {/* Add tag input */}
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="输入新技能标签 (按添加)..."
                            value={newSkillInputs[catIdx] || ''}
                            onChange={(e) => setNewSkillInputs({ ...newSkillInputs, [catIdx]: e.target.value })}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleAddSkillTag(catIdx);
                              }
                            }}
                            className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => handleAddSkillTag(catIdx)}
                            className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-700"
                          >
                            添加标签
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Add New Category */}
                  <div className="flex gap-2 mt-3 pt-3 border-t border-slate-100">
                    <input
                      type="text"
                      placeholder="新分类名称 (如：项目管理)..."
                      value={newCategoryName}
                      onChange={(e) => setNewCategoryName(e.target.value)}
                      className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    />
                    <button
                      type="button"
                      onClick={handleAddCategory}
                      className="px-4 py-2 bg-slate-800 text-white text-xs font-bold rounded-xl hover:bg-slate-700 flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      添加技能类别
                    </button>
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsBioModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    保存修改
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal 2: Edit Education */}
      <AnimatePresence>
        {isAdmin && isEduModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-indigo-600" />
                  编辑教育背景
                </h3>
                <button
                  onClick={() => setIsEduModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveEducation} className="space-y-6">
                <div className="space-y-4">
                  {eduList.map((edu, idx) => (
                    <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 relative">
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                          教育项 #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveEduItem(idx)}
                          className="text-rose-500 hover:text-rose-700 text-xs font-bold flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          删除
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-3 mb-3">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">学校名称</label>
                          <input
                            type="text"
                            value={edu.school}
                            onChange={(e) => {
                              const updated = [...eduList];
                              updated[idx].school = e.target.value;
                              setEduList(updated);
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg font-bold"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">就读时间</label>
                          <input
                            type="text"
                            value={edu.period}
                            onChange={(e) => {
                              const updated = [...eduList];
                              updated[idx].period = e.target.value;
                              setEduList(updated);
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-indigo-600 font-semibold"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-3 mb-3">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">学历层次</label>
                          <input
                            type="text"
                            value={edu.degree}
                            onChange={(e) => {
                              const updated = [...eduList];
                              updated[idx].degree = e.target.value;
                              setEduList(updated);
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">专业名称</label>
                          <input
                            type="text"
                            value={edu.major}
                            onChange={(e) => {
                              const updated = [...eduList];
                              updated[idx].major = e.target.value;
                              setEduList(updated);
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-700 mb-1">GPA / 绩点</label>
                          <input
                            type="text"
                            value={edu.gpa}
                            onChange={(e) => {
                              const updated = [...eduList];
                              updated[idx].gpa = e.target.value;
                              setEduList(updated);
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">相关课程/说明 (多个用逗号隔开)</label>
                        <input
                          type="text"
                          value={edu.details.join('，')}
                          onChange={(e) => {
                            const updated = [...eduList];
                            updated[idx].details = e.target.value.split(/[,，]/).map(s => s.trim()).filter(Boolean);
                            setEduList(updated);
                          }}
                          className="w-full px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-700"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleAddEduItem}
                  className="w-full py-2.5 border-2 border-dashed border-indigo-200 text-indigo-600 rounded-xl text-xs font-bold hover:bg-indigo-50 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  添加一项教育经历
                </button>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsEduModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    保存教育背景
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal 3: Edit Interest */}
      <AnimatePresence>
        {isAdmin && isInterestModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-slate-100"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Star className="w-5 h-5 text-indigo-600" />
                  编辑兴趣与生活板块
                </h3>
                <button
                  onClick={() => setIsInterestModalOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveInterest} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">模块标题</label>
                  <input
                    type="text"
                    value={interestTitle}
                    onChange={(e) => setInterestTitle(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">生活与兴趣文案</label>
                  <textarea
                    rows={4}
                    value={interestBio}
                    onChange={(e) => setInterestBio(e.target.value)}
                    className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-xl leading-relaxed"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsInterestModalOpen(false)}
                    className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    保存修改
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
