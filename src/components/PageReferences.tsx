import { referencesData, ReferenceItem } from '../data/referencesData';
import { Bookmark, ExternalLink, BookOpen, GraduationCap, FileText, Globe } from 'lucide-react';

export default function PageReferences() {
  const categories = [
    { id: 'books', name: 'Curated Textbooks', icon: BookOpen, color: 'text-amber-500 bg-amber-50 border-amber-100' },
    { id: 'courses', name: 'Interactive Courses', icon: GraduationCap, color: 'text-blue-500 bg-blue-50 border-blue-100' },
    { id: 'documentation', name: 'Official Library API Docs', icon: FileText, color: 'text-indigo-500 bg-indigo-50 border-indigo-100' },
    { id: 'academic', name: 'Global Tech Institutions', icon: Globe, color: 'text-emerald-500 bg-emerald-50 border-emerald-100' },
  ];

  const getFilteredRefs = (catId: string): ReferenceItem[] => {
    return referencesData.filter(ref => ref.category === catId);
  };

  return (
    <div id="page-references" className="space-y-12">
      {/* Page Header */}
      <div className="space-y-2">
        <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">Chapter 10</span>
        <h2 className="text-3xl font-extrabold text-slate-800">Academic References & Resources</h2>
        <p className="text-sm text-slate-500 max-w-2xl">
          Expand your machine learning literacy. Explore standard curriculum textbooks, video courses, official API documentations, and cloud-native training guides.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="space-y-10">
        {categories.map((cat) => {
          const CatIcon = cat.icon;
          const items = getFilteredRefs(cat.id);

          return (
            <div key={cat.id} className="space-y-4">
              {/* Category Header Row */}
              <div className="flex items-center gap-2.5 pb-2 border-b border-slate-100">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${cat.color}`}>
                  <CatIcon className="w-4 h-4" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-800 font-display">{cat.name}</h3>
                <span className="text-xs font-mono font-bold text-slate-400">({items.length} materials)</span>
              </div>

              {/* Reference list cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {items.map((ref, idx) => (
                  <div
                    id={`ref-card-${cat.id}-${idx}`}
                    key={idx}
                    className="glass-card rounded-2xl p-5 border-blue-100/30 hover:border-blue-400 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div>
                        <p className="text-[9px] font-mono font-bold text-blue-500 uppercase tracking-wider">{ref.authorOrSource}</p>
                        <h4 className="text-sm sm:text-base font-extrabold text-slate-800 leading-snug mt-1">{ref.title}</h4>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {ref.description}
                      </p>
                    </div>

                    {/* Direct external redirection link */}
                    <div className="pt-4 mt-2 border-t border-slate-100 text-right">
                      <a
                        href={ref.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-200 bg-white hover:bg-blue-50 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
                      >
                        <span>Access Resource</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
