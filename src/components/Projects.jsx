import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, ExternalLink, RefreshCw } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import { GITHUB_CONFIG } from '../data/projects';
import { fetchGitHubProjects, getFallbackProjects } from '../services/githubProjects';

const INITIAL_OTHER_VISIBLE = 6;

const STATUS_STYLES = {
  'In Progress': {
    badge: 'bg-red-500/10 text-red-400 border-red-500/30',
    dot: 'bg-red-500 animate-pulse',
  },
  Completed: {
    badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
    dot: 'bg-emerald-400',
  },
  Experimental: {
    badge: 'bg-amber-500/10 text-amber-400 border-amber-500/25',
    dot: 'bg-amber-400',
  },
};

const StatusBadge = ({ status }) => {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Completed;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${style.badge}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {status}
    </span>
  );
};

const CategoryHeader = ({ title, count, accent = 'zinc', rightContent = null }) => {
  const dotClass =
    accent === 'red-pulse'
      ? 'bg-red-500 animate-pulse'
      : accent === 'red'
        ? 'bg-red-500'
        : 'bg-gray-400';

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div className="flex items-center gap-3">
        <span className={`w-2.5 h-2.5 rounded-full ${dotClass}`} />
        <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white">{title}</h3>
        <span className="px-2.5 py-0.5 text-xs font-mono bg-zinc-900 text-gray-300 border border-zinc-800 rounded-full">
          {count}
        </span>
      </div>
      {rightContent}
    </div>
  );
};

const TagList = ({ tags }) => (
  <div className="flex flex-wrap gap-2">
    {tags.map((tag) => (
      <span
        key={tag}
        className="px-3 py-1 bg-black text-xs font-medium text-gray-300 rounded-md border border-zinc-800"
      >
        {tag}
      </span>
    ))}
  </div>
);

const ProjectLinks = ({ githubUrl, demoUrl, title }) => (
  <div className="flex flex-wrap items-center gap-3">
    <a
      href={githubUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={`View ${title} source code on GitHub`}
      className="inline-flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
    >
      <FiGithub size={17} />
      <span>View Repository</span>
      <ArrowUpRight size={15} className="text-gray-500 group-hover:text-red-400 transition-colors" />
    </a>

    {demoUrl && (
      <a
        href={demoUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open live demo of ${title}`}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-600/15 hover:bg-red-600 text-red-400 hover:text-white border border-red-500/30 transition-all"
      >
        <ExternalLink size={14} />
        <span>Live Demo</span>
      </a>
    )}
  </div>
);

const Projects = () => {
  const [projectData, setProjectData] = useState(() => getFallbackProjects());
  const [isSyncing, setIsSyncing] = useState(true);
  const [showAllOther, setShowAllOther] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function syncRepositories() {
      const result = await fetchGitHubProjects();
      if (isMounted) {
        setProjectData(result);
        setIsSyncing(false);
      }
    }

    syncRepositories();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleManualSync = async () => {
    setIsSyncing(true);
    const result = await fetchGitHubProjects({ forceRefresh: true });
    setProjectData(result);
    setIsSyncing(false);
  };

  const { currentlyBuilding, featured, other, syncStatus } = projectData;
  const visibleOther = showAllOther ? other : other.slice(0, INITIAL_OTHER_VISIBLE);

  const syncLabel = isSyncing
    ? 'Syncing GitHub...'
    : syncStatus === 'live'
      ? 'Live GitHub Sync'
      : syncStatus === 'cached'
        ? 'GitHub Synced'
        : 'Offline Snapshot';

  return (
    <section className="bg-zinc-950 text-white py-20 px-6 md:px-20 relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-[420px] h-[420px] bg-red-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Recent <span className="text-red-500">Innovations</span>
            </h2>
            <div className="h-1 w-24 bg-red-600 mb-4" />
            <p className="text-gray-400 max-w-2xl">
              Automatically synced with my public GitHub repositories—featuring active builds, selected AI/ML systems, and ongoing experiments.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={handleManualSync}
              disabled={isSyncing}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-xs font-medium text-gray-300 transition-colors disabled:opacity-60 cursor-pointer"
              title="Refresh public repositories from GitHub"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  syncStatus === 'fallback' ? 'bg-amber-400' : 'bg-emerald-400'
                }`}
              />
              <span>{syncLabel}</span>
              <RefreshCw size={13} className={isSyncing ? 'animate-spin text-red-400' : 'text-gray-400'} />
            </button>

            <a
              href={`${GITHUB_CONFIG.profileUrl}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
            >
              Explore All My Repositories{' '}
              <Code2 size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>

        {/* 1. Currently Building */}
        {currentlyBuilding.length > 0 && (
          <div className="mb-14">
            <CategoryHeader
              title="Currently Building"
              count={currentlyBuilding.length}
              accent="red-pulse"
            />

            <div className="space-y-6">
              {currentlyBuilding.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  viewport={{ once: true }}
                  className="bg-zinc-900 border border-red-500/30 hover:border-red-500/60 rounded-xl p-8 hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden"
                >
                  <div className="absolute -top-20 -right-20 w-64 h-64 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-2 px-3 py-1 bg-red-600/15 border border-red-500/30 rounded-full text-xs font-bold uppercase tracking-wider text-red-400">
                          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                          {project.highlightLabel || 'Currently Building'}
                        </span>
                        <StatusBadge status={project.status} />
                        {(project.stageNote || project.updatedLabel) && (
                          <span className="text-xs font-mono text-gray-400">
                            {project.stageNote || `Updated ${project.updatedLabel}`}
                          </span>
                        )}
                      </div>

                      <ProjectLinks
                        githubUrl={project.githubUrl}
                        demoUrl={project.demoUrl}
                        title={project.title}
                      />
                    </div>

                    <p className="text-xs uppercase tracking-wider text-gray-400 font-medium mb-1">
                      {project.category}
                    </p>
                    <h4 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-red-400 transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-gray-300 mb-5 leading-relaxed max-w-4xl">
                      {project.description}
                    </p>

                    {project.highlights.length > 0 && (
                      <ul className="grid md:grid-cols-3 gap-3 mb-6">
                        {project.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-gray-300 bg-black/50 border border-zinc-800/90 rounded-lg p-3"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <TagList tags={project.tags} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* 2. Featured Projects */}
        {featured.length > 0 && (
          <div className="mb-14">
            <CategoryHeader
              title="Featured Projects"
              count={featured.length}
              accent="red"
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
              {featured.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 hover:-translate-y-2 hover:border-red-500/50 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
                      <span className="text-xs uppercase tracking-wider text-gray-400 font-medium">
                        {project.category}
                      </span>
                      <StatusBadge status={project.status} />
                    </div>

                    <h4 className="text-2xl font-bold mb-3 group-hover:text-red-400 transition-colors">
                      {project.title}
                    </h4>

                    <p className="text-gray-400 mb-5 leading-relaxed">
                      {project.description}
                    </p>

                    {project.highlight && (
                      <p className="text-xs text-gray-300 bg-black/50 border border-zinc-800/80 rounded-lg px-3.5 py-2.5 mb-5">
                        {project.highlight}
                      </p>
                    )}
                  </div>

                  <div>
                    <TagList tags={project.tags} />

                    <div className="pt-5 mt-6 border-t border-zinc-800/80 flex items-center justify-between gap-4">
                      <ProjectLinks
                        githubUrl={project.githubUrl}
                        demoUrl={project.demoUrl}
                        title={project.title}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* 3. Other Projects (Auto-Synced Public Repositories) */}
        {other.length > 0 && (
          <div>
            <CategoryHeader
              title="Other Projects"
              count={other.length}
              accent="zinc"
              rightContent={
                other.length > INITIAL_OTHER_VISIBLE && (
                  <button
                    type="button"
                    onClick={() => setShowAllOther((prev) => !prev)}
                    className="text-xs font-semibold uppercase tracking-wider text-red-400 hover:text-white border border-zinc-800 hover:border-red-500/50 bg-zinc-900 px-3.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    {showAllOther ? 'Show Fewer' : `Show All (${other.length})`}
                  </button>
                )
              }
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleOther.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:-translate-y-1.5 hover:border-red-500/50 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] uppercase tracking-wider text-gray-400 font-medium">
                        {project.category}
                      </span>
                      <StatusBadge status={project.status} />
                    </div>

                    <h4 className="text-xl font-bold mb-2 group-hover:text-red-400 transition-colors">
                      {project.title}
                    </h4>

                    <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {project.highlight && (
                      <p className="text-xs text-gray-300 bg-black/50 border border-zinc-800/80 rounded-lg px-3 py-2 mb-4">
                        {project.highlight}
                      </p>
                    )}
                  </div>

                  <div>
                    <TagList tags={project.tags} />

                    <div className="pt-4 mt-5 border-t border-zinc-800/80 flex items-center justify-between gap-3">
                      <ProjectLinks
                        githubUrl={project.githubUrl}
                        demoUrl={project.demoUrl}
                        title={project.title}
                      />
                      {project.updatedLabel && (
                        <span className="text-[11px] font-mono text-gray-500 shrink-0">
                          {project.updatedLabel}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
