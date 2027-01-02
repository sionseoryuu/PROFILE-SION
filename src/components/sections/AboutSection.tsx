'use client';

import { motion } from 'framer-motion';
import { Briefcase, Heart, Sparkles, Wrench } from 'lucide-react';
import { BunnyMascot } from '@/components/bunny/BunnyMascot';
import type { Profile } from '@/types/database';

export function AboutSection({ profile }: { profile: Profile }) {
  return (
    <section id="about" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-bunny-blue-soft text-bunny-charcoal text-xs font-heading font-semibold uppercase tracking-wider mb-3">
            About Me
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-bunny-charcoal">
            Meet the Creator Behind the Bunny
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 rounded-4xl bg-gradient-to-br from-bunny-blue-soft via-white to-bunny-pink-soft border border-bunny-blue/40 p-7 sm:p-8 shadow-pastel flex flex-col items-center text-center"
          >
            <div className="relative w-44 h-44 rounded-full bg-white border-4 border-white shadow-pastel flex items-center justify-center overflow-hidden mb-5">
              {profile.avatar_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={profile.avatar_url}
                  alt={profile.creator_name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <BunnyMascot pose="sitting" size={160} animate={false} />
              )}
            </div>

            <h3 className="font-heading font-bold text-2xl text-bunny-charcoal">
              {profile.creator_name}
            </h3>
            <p className="mt-1 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/90 border border-bunny-pink/60 text-sm font-semibold text-bunny-pink-deep">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{profile.role}</span>
            </p>

            <div className="mt-6 w-full rounded-3xl bg-white/85 border border-bunny-lavender p-4 text-left">
              <div className="flex items-center gap-2 text-xs font-heading font-semibold uppercase tracking-wide text-bunny-muted mb-1.5">
                <Briefcase className="w-3.5 h-3.5 text-bunny-blue-deep" />
                <span>Experience</span>
              </div>
              <p className="text-sm font-semibold text-bunny-charcoal">{profile.experience}</p>
            </div>
          </motion.div>

          {/* Right Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col gap-5"
          >
            {/* Introduction */}
            <div className="pastel-card p-6 sm:p-7">
              <h4 className="font-heading font-semibold text-xl mb-2.5 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-bunny-pink-deep" />
                <span>Personal Introduction</span>
              </h4>
              <p className="text-bunny-muted leading-relaxed text-[15px] sm:text-base">
                {profile.bio}
              </p>
            </div>

            {/* Philosophy Bunny-Themed Card */}
            <div className="rounded-3xl bg-bunny-lavender/60 border border-bunny-lavender p-6 sm:p-7 flex flex-col sm:flex-row gap-4 items-center">
              <div className="shrink-0">
                <BunnyMascot pose="heart" size={92} />
              </div>
              <div className="text-center sm:text-left">
                <p className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold uppercase tracking-wider text-bunny-pink-deep mb-1">
                  <Heart className="w-3.5 h-3.5 fill-bunny-pink" />
                  <span>Creative Philosophy</span>
                </p>
                <p className="font-accent text-2xl leading-snug text-bunny-charcoal">
                  &ldquo;{profile.philosophy}&rdquo;
                </p>
              </div>
            </div>

            {/* Skills & Tools Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="pastel-card p-6">
                <h4 className="font-heading font-semibold text-base mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-bunny-pink-deep" />
                  <span>Skills &amp; Expertise</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-full bg-bunny-pink-soft border border-bunny-pink/60 text-xs sm:text-sm font-semibold text-bunny-charcoal"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pastel-card p-6">
                <h4 className="font-heading font-semibold text-base mb-3 flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-bunny-blue-deep" />
                  <span>Software &amp; Tools</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {profile.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 rounded-full bg-bunny-blue-soft border border-bunny-blue/80 text-xs sm:text-sm font-semibold text-bunny-charcoal"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
