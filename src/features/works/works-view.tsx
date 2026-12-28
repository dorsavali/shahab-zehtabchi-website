"use client";

import Image from "next/image";
import { type CSSProperties, useLayoutEffect, useRef, useState } from "react";

import { SplitControl } from "@/components/split-control/split-control";

import { WorkMosaic } from "./work-mosaic";
import type { Project, ProjectImage, WorkGroup } from "./works-data";
import styles from "./works.module.css";

const INITIAL_WORKS_SPLIT = 34.4;

function WorkImage({ image }: { image: ProjectImage }) {
  return (
    <Image
      src={image.url}
      alt={image.alt}
      width={image.width}
      height={image.height}
      unoptimized
      className={styles.workImage}
    />
  );
}

function WorkContent({ project, coverShown = false, showDetailTitle = true }: {
  project: Project;
  coverShown?: boolean;
  showDetailTitle?: boolean;
}) {
  const [first, ...rest] = project.content;
  return (
    <>
      {first?.image && !coverShown && <WorkImage image={first.image} />}
      {showDetailTitle && project.detailTitle && <h2 className={styles.detailTitle}>{project.detailTitle}</h2>}
      {first?.text && <div className={styles.bodyText}>{first.text}</div>}
      {rest.map(({ image, text }, index) => (
        <div key={index} className={styles.contentRow}>
          {image && <WorkImage image={image} />}
          {text && <div className={styles.bodyText}>{text}</div>}
        </div>
      ))}
    </>
  );
}

function DesktopWork({ project, expanded, hidden }: {
  project: Project;
  expanded: boolean;
  hidden: boolean;
}) {
  const firstImage = project.content[0]?.image;
  const cover = firstImage ?? (!expanded ? project.content.find(({ image }) => image)?.image : undefined);

  return (
    <article className={styles.desktopProject} aria-label={project.title} aria-hidden={!expanded} hidden={hidden}>
      {cover && (
        <figure className={styles.preview}>
          <WorkImage image={cover} />
          <WorkMosaic clear={expanded} />
        </figure>
      )}
      {expanded && (
        <div className={styles.projectDetails}>
          <WorkContent project={project} coverShown={!!firstImage} />
        </div>
      )}
    </article>
  );
}

export function WorksView({ groups }: { groups: WorkGroup[] }) {
  const [selected, setSelected] = useState<Project>();
  const [mobileSelected, setMobileSelected] = useState<Project>();
  const [preview, setPreview] = useState<Project>();
  const [split, setSplit] = useState(INITIAL_WORKS_SPLIT);
  const hoveredProject = preview?.id !== selected?.id ? preview : undefined;
  const desktopProjects = [selected, hoveredProject].filter((project) => project !== undefined);
  const mobileList = useRef<HTMLDivElement>(null);
  const mobileTitle = useRef<HTMLButtonElement>(null);
  const desktopDetail = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (desktopDetail.current) desktopDetail.current.scrollTop = 0;
  }, [selected]);

  useLayoutEffect(() => {
    const list = mobileList.current;
    const title = mobileTitle.current;
    const page = document.scrollingElement;
    if (!list || !title || !page || !title.getClientRects().length) return;

    // Let even the last title reach the header when its panel is collapsed.
    list.style.setProperty("--works-extra-scroll", "0px");
    const margin = parseFloat(getComputedStyle(title).scrollMarginTop);
    const target = title.getBoundingClientRect().top + window.scrollY - margin;
    const listBottom = list.getBoundingClientRect().bottom + window.scrollY;
    const extra = Math.max(0, Math.ceil(target + page.clientHeight - listBottom));
    list.style.setProperty("--works-extra-scroll", `${extra}px`);
    title.scrollIntoView({ block: "start", behavior: "instant" });
    if (!mobileSelected) title.focus({ preventScroll: true });
  }, [mobileSelected]);

  useLayoutEffect(() => {
    if (desktopDetail.current && hoveredProject) desktopDetail.current.scrollTop = 0;
  }, [hoveredProject]);

  function closeMobileProject() {
    setMobileSelected(undefined);
  }

  return (
    <main aria-label="Works">
      <div className={styles.mobile} ref={mobileList}>
        {groups.map(({ id, label, projects }) => (
          <section key={id} aria-label={label} className={styles.group}>
            <h2 className={styles.category}>{label}</h2>
            <ul className={styles.projectList}>
              {projects.map((project) => {
                const open = mobileSelected?.id === project.id;
                const panelId = `work-panel-${project.id}`;
                return (
                  <li key={project.id} className={open ? styles.expandedProject : undefined}>
                    <button
                      type="button"
                      className={styles.projectTitle}
                      aria-expanded={open}
                      aria-controls={open ? panelId : undefined}
                      onClick={(event) => {
                        mobileTitle.current = event.currentTarget;
                        if (open) closeMobileProject();
                        else setMobileSelected(project);
                      }}
                    >
                      {project.title}
                    </button>
                    {open && (
                      <div className={styles.mobilePanel} id={panelId}>
                        <article className={styles.mobileDetails} aria-label={project.title} tabIndex={0}>
                          <WorkContent project={project} showDetailTitle={false} />
                        </article>
                        <button
                          type="button"
                          className={styles.collapse}
                          aria-label={`Close ${project.title}`}
                          onClick={closeMobileProject}
                        >
                          <Image src="/icons/collapse.svg" alt="" width={54} height={54} />
                        </button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <div className={styles.desktop} style={{ "--split": `${split}%` } as CSSProperties}>
        <div className={styles.desktopDetails} ref={desktopDetail}>
          <div className={styles.desktopArticle}>
            {desktopProjects.map((project) => (
              <DesktopWork
                key={project.id}
                project={project}
                expanded={project.id === selected?.id}
                hidden={!!hoveredProject && project.id !== hoveredProject.id}
              />
            ))}
          </div>
        </div>
        <div className={styles.desktopList}>
          {groups.map(({ id, label, projects }) => (
            <section key={id} aria-label={label} className={styles.group}>
              <h2 className={styles.category}>{label}</h2>
              <ul className={styles.projectList}>
                {projects.map((project) => (
                  <li key={project.id}>
                    <button
                      type="button"
                      className={styles.projectTitle}
                      aria-pressed={selected?.id === project.id}
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") setPreview(project);
                      }}
                      onPointerLeave={() => setPreview(undefined)}
                      onFocus={() => setPreview(project)}
                      onBlur={() => setPreview(undefined)}
                      onClick={() => {
                        setPreview(undefined);
                        setSelected(project);
                      }}
                    >
                      {project.title}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <SplitControl
          value={split}
          label="Width of project details"
          valueText={`${Math.round(split)}% project details`}
          onChange={setSplit}
          step={0.1}
          thumbOnly
        />
      </div>
    </main>
  );
}
