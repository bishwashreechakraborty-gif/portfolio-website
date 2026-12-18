import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Code2, ExternalLink, RefreshCw } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import { GITHUB_CONFIG } from '../data/projects';
import { fetchGitHubProjects, getFallbackProjects } from '../services/githubProjects';
import {
  JITTER_EASE,
  staggerContainerPreset,
  staggerItemPreset,
  VIEWPORT_CONFIG,
} from '../motion/presets';
import SectionHeading from './SectionHeading';

const PASTEL_ACCENTS = [
  'bg-[#EAE4FA]/60',
  'bg-[#E3EEF9]/60',
  'bg-[#F9E6DC]/60',
  'bg-[#FBF4D9]/70',
];

const formatProjectNumber = (index) => String(index + 1).padStart(2, '0');

const StatusPill = ({ status }) => {
  const styles =
    status === 'In Progress'
      ? 'bg-[#EAE4FA] text-[#1E1E1E] border-[#5A4896]/30'
      : 'bg-[#E3EEF9] text-[#1E1E1E] border-black/10';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm font-mono text-[11px] font-medium border ${styles}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          status === 'In Progress' ? 'bg-[#5A4896] motion-safe:animate-pulse' : 'bg-emerald-700'
        }`}
      />
      {status}
    </span>
  );
};

const ProjectLinks = ({ githubUrl, demoUrl, title, shouldReduceMotion }) => (
  <div className="flex flex-wrap items-center gap-4">
    <motion.a
      href={githubUrl}
      target="_blank"
      rel="noreferrer"
      whileHover={shouldReduceMotion ? undefined : { x: 1.5 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
      aria-label={`View ${title} repository on GitHub`}
      className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E1E1E] hover:text-[#5A4896] transition-colors"
    >
      <FiGithub size={15} />
      <span className="nav-underline">GitHub</span>
      <ArrowUpRight
        size={14}
        className="text-[#6E6E6E] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-[#5A4896] transition-transform"
      />
    </motion.a>

    {demoUrl && (
      <motion.a
        href={demoUrl}
        target="_blank"
        rel="noreferrer"
        whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
        aria-label={`Open live demo of ${title}`}
        className="group/demo inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-xs font-semibold bg-[#1E1E1E] hover:bg-[#333333] text-[#FFFFFF] transition-colors"
      >
        <ExternalLink size={12} />
        <span>Live Demo</span>
        <ArrowUpRight
          size={12}
          className="group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5 transition-transform"
        />
      </motion.a>
    )}
  </div>
);

const SequentialTags = ({ tags, shouldReduceMotion, baseDelay = 0.08 }) => (
  <motion.div
    {...(shouldReduceMotion ? {} : staggerContainerPreset(0.032, baseDelay))}
    className="flex flex-wrap gap-2 mb-6"
  >
    {tags.map((tag) => (
      <motion.span
        key={tag}
        variants={shouldReduceMotion ? undefined : staggerItemPreset}
        className="px-2.5 py-1 bg-[#FAF9F5] border border-black/[0.09] rounded-sm font-mono text-[11px] text-[#1E1E1E]"
      >
        {tag}
      </motion.span>
    ))}
  </motion.div>
);

const Projects = () => {
  const [projectData, setProjectData] = useState(() => getFallbackProjects());
  const [isSyncing, setIsSyncing] = useState(true);
  const [showMoreProjects, setShowMoreProjects] = useState(false);
  const shouldReduceMotion = useReducedMotion();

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

  const handleManualRefresh = async () => {
    setIsSyncing(true);
    const result = await fetchGitHubProjects({ forceRefresh: true });
    setProjectData(result);
    setIsSyncing(false);
  };

  const { currentlyBuilding, featured, other, syncStatus, errorMessage } = projectData;

  const syncLabel = isSyncing
    ? 'Syncing GitHub...'
    : syncStatus === 'live'
      ? 'Live GitHub Sync'
      : syncStatus === 'cached'
        ? 'GitHub Synced (Cached)'
        : syncStatus === 'stale-cache'
          ? 'Cached Fallback'
          : 'Snapshot Fallback';

  return (
    <section
      id="projects"
      className="bg-[#FAF9F5] text-[#1E1E1E] py-24 border-b border-black/[0.08] relative"
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header + Sync Controls */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-6">
          <div>
            <SectionHeading
              indexLabel="03"
              subtitle="Selected Works · Text-Only Index"
              title="Featured"
              italicAccent="Projects"
              className="!mb-3"
            />
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.45, delay: 0.1, ease: JITTER_EASE }}
              className="text-[#555555] max-w-2xl leading-relaxed"
            >
              Automatically synchronized with my public GitHub repositories—ranked by technical depth, documentation quality, and real implementation.
            </motion.p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                onClick={handleManualRefresh}
                disabled={isSyncing}
                whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#FFFFFF] hover:bg-[#F4F2EC] border border-black/15 rounded-md text-xs font-medium text-[#1E1E1E] transition-colors disabled:opacity-60 cursor-pointer"
                title="Fetch latest public repositories from GitHub"
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    syncStatus === 'live' || syncStatus === 'cached'
                      ? 'bg-emerald-600'
                      : 'bg-amber-600'
                  }`}
                />
                <span>Refresh GitHub Projects</span>
                <RefreshCw
                  size={13}
                  className={isSyncing ? 'animate-spin text-[#5A4896]' : 'text-[#6E6E6E]'}
                />
              </motion.button>

              <a
                href={`${GITHUB_CONFIG.profileUrl}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#1E1E1E] hover:text-[#5A4896] transition-colors group"
              >
                <span className="nav-underline">All Repositories</span>
                <Code2 size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>

            <p className="font-mono text-[11px] text-[#6E6E6E]" role="status">
              {syncLabel}
              {errorMessage ? ' — showing verified cached/snapshot data' : ''}
            </p>
          </div>
        </div>

        {/* 1. Featured Projects — Strictly Text-Only Editorial Grid */}
        {featured.length > 0 && (
          <div className="mb-16">
            <div className="grid md:grid-cols-2 gap-6">
              {featured.map((project, index) => {
                const isLead = index === 0;
                const badgeWash = PASTEL_ACCENTS[index % PASTEL_ACCENTS.length];
                return (
                  <motion.article
                    key={project.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.48, delay: index * 0.07, ease: JITTER_EASE }}
                    viewport={VIEWPORT_CONFIG}
                    whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                    className={`${
                      isLead ? 'md:col-span-2' : ''
                    } bg-[#FFFFFF] hover:bg-[#FCFBF8] border border-black/[0.1] hover:border-[#5A4896]/55 rounded-md p-6 sm:p-8 transition-colors duration-300 group flex flex-col justify-between shadow-[0_2px_14px_rgba(30,30,30,0.03)] hover:shadow-[0_14px_34px_rgba(30,30,30,0.06)]`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-black/[0.07]">
                        <div className="flex items-center gap-3">
                          <motion.span
                            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={VIEWPORT_CONFIG}
                            transition={{
                              duration: 0.35,
                              delay: index * 0.07 + 0.08,
                              ease: JITTER_EASE,
                            }}
                            className={`font-mono text-xs font-semibold px-2.5 py-1 rounded-sm ${badgeWash} border border-black/[0.08] text-[#1E1E1E] group-hover:scale-105 transition-transform`}
                          >
                            {formatProjectNumber(index)}
                          </motion.span>
                          <span className="font-mono text-xs uppercase tracking-wider text-[#6E6E6E]">
                            {project.category}
                          </span>
                        </div>
                        <StatusPill status={project.status} />
                      </div>

                      <h3 className="font-editorial text-3xl sm:text-4xl font-normal text-[#1E1E1E] mb-3 group-hover:translate-x-1 group-hover:text-[#5A4896] transition-all duration-300">
                        <span className="relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-[#5A4896] after:origin-left after:scale-x-0 group-hover:after:scale-x-100 after:transition-transform after:duration-300">
                          {project.title}
                        </span>
                      </h3>

                      <p
                        className={`text-[#444444] leading-relaxed mb-4 ${
                          isLead ? 'text-base sm:text-lg max-w-4xl' : 'text-sm sm:text-base'
                        }`}
                      >
                        {project.description}
                      </p>

                      {project.highlight && (
                        <p className="text-xs font-mono text-[#1E1E1E] bg-[#FAF9F5] border border-black/[0.08] rounded-sm px-3.5 py-2.5 mb-5">
                          {project.highlight}
                        </p>
                      )}
                    </div>

                    <div>
                      <SequentialTags
                        tags={project.tags}
                        shouldReduceMotion={shouldReduceMotion}
                        baseDelay={index * 0.05 + 0.1}
                      />

                      <div className="pt-4 border-t border-black/[0.07] flex flex-wrap items-center justify-between gap-4">
                        <ProjectLinks
                          githubUrl={project.githubUrl}
                          demoUrl={project.demoUrl}
                          title={project.title}
                          shouldReduceMotion={shouldReduceMotion}
                        />
                        {project.updatedLabel && (
                          <span className="font-mono text-[11px] text-[#6E6E6E]">
                            Updated {project.updatedLabel}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}

        {/* 2. Currently Building — Rendered only when active builds exist */}
        {currentlyBuilding.length > 0 && (
          <div className="mb-14">
            <div className="flex items-center justify-between gap-4 mb-6 pb-3 border-b border-black/[0.09]">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#5A4896] motion-safe:animate-pulse" />
                <h3 className="font-editorial text-2xl sm:text-3xl font-normal text-[#1E1E1E]">
                  Currently Building
                </h3>
                <span className="font-mono text-xs px-2 py-0.5 rounded-sm bg-[#EAE4FA] border border-black/10 text-[#1E1E1E]">
                  {currentlyBuilding.length}
                </span>
              </div>
              <span className="font-mono text-xs text-[#6E6E6E]">Active Development</span>
            </div>

            <div className="space-y-5">
              {currentlyBuilding.map((project, index) => (
                <motion.article
                  key={project.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.48, delay: index * 0.06, ease: JITTER_EASE }}
                  viewport={VIEWPORT_CONFIG}
                  className="bg-[#FFFFFF] hover:bg-[#FCFBF8] border border-[#5A4896]/35 hover:border-[#5A4896] rounded-md p-6 sm:p-8 transition-colors group"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-sm bg-[#EAE4FA] border border-black/[0.08] text-[#1E1E1E]">
                        {formatProjectNumber(index)}
                      </span>
                      <StatusPill status={project.status} />
                      {(project.stageNote || project.updatedLabel) && (
                        <span className="font-mono text-xs text-[#6E6E6E]">
                          {project.stageNote || `Updated ${project.updatedLabel}`}
                        </span>
                      )}
                    </div>

                    <ProjectLinks
                      githubUrl={project.githubUrl}
                      demoUrl={project.demoUrl}
                      title={project.title}
                      shouldReduceMotion={shouldReduceMotion}
                    />
                  </div>

                  <h4 className="font-editorial text-3xl font-normal text-[#1E1E1E] mb-2 group-hover:translate-x-1 group-hover:text-[#5A4896] transition-all duration-300">
                    <span className="relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-[#5A4896] after:origin-left after:scale-x-0 group-hover:after:scale-x-100 after:transition-transform after:duration-300">
                      {project.title}
                    </span>
                  </h4>

                  <p className="text-[#444444] leading-relaxed mb-5 max-w-4xl">
                    {project.description}
                  </p>

                  {project.highlights.length > 0 && (
                    <ul className="grid md:grid-cols-3 gap-3 mb-5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="text-xs sm:text-sm text-[#1E1E1E] bg-[#FAF9F5] border border-black/[0.08] rounded-sm p-3.5 leading-relaxed"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  <SequentialTags
                    tags={project.tags}
                    shouldReduceMotion={shouldReduceMotion}
                    baseDelay={0.08}
                  />
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* 3. More Projects — Smooth collapse/expand toggle */}
        {other.length > 0 && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#6E6E6E]">
                  Additional Public Repositories
                </p>
                <p className="text-sm text-[#444444] mt-0.5">
                  {other.length} additional documented projects synced from GitHub.
                </p>
              </div>

              <motion.button
                type="button"
                onClick={() => setShowMoreProjects((prev) => !prev)}
                aria-expanded={showMoreProjects}
                whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#FFFFFF] hover:bg-[#EAE4FA]/60 border border-black/15 text-sm font-semibold text-[#1E1E1E] transition-colors cursor-pointer"
              >
                <span>
                  {showMoreProjects ? 'Hide More Projects' : `View More Projects (${other.length})`}
                </span>
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${showMoreProjects ? 'rotate-180' : ''}`}
                />
              </motion.button>
            </div>

            <AnimatePresence initial={false}>
              {showMoreProjects && (
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.32, ease: JITTER_EASE }}
                  className="overflow-hidden"
                >
                  <div className="mt-8 border border-black/[0.09] rounded-md bg-[#FFFFFF] divide-y divide-black/[0.08]">
                    {other.map((project, index) => (
                      <motion.div
                        key={project.id}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: Math.min(index * 0.035, 0.25),
                          ease: JITTER_EASE,
                        }}
                        className="p-6 hover:bg-[#FAF9F5] transition-colors group flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                      >
                        <div className="lg:max-w-2xl">
                          <div className="flex flex-wrap items-center gap-3 mb-2">
                            <span className="font-mono text-xs text-[#5A4896] font-semibold">
                              {formatProjectNumber(featured.length + index)}
                            </span>
                            <h4 className="font-editorial text-2xl font-normal text-[#1E1E1E] group-hover:translate-x-1 group-hover:text-[#5A4896] transition-all">
                              <span className="relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-[#5A4896] after:origin-left after:scale-x-0 group-hover:after:scale-x-100 after:transition-transform after:duration-300">
                                {project.title}
                              </span>
                            </h4>
                            <span className="font-mono text-[11px] text-[#6E6E6E]">
                              · {project.category}
                            </span>
                          </div>

                          <p className="text-sm text-[#555555] leading-relaxed mb-3">
                            {project.description}
                          </p>

                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 bg-[#FAF9F5] border border-black/[0.08] rounded-sm font-mono text-[11px] text-[#1E1E1E]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-2 shrink-0">
                          <ProjectLinks
                            githubUrl={project.githubUrl}
                            demoUrl={project.demoUrl}
                            title={project.title}
                            shouldReduceMotion={shouldReduceMotion}
                          />
                          {project.updatedLabel && (
                            <span className="font-mono text-[11px] text-[#6E6E6E]">
                              Updated {project.updatedLabel}
                            </span>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
