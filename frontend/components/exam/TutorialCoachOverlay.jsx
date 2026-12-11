'use client';

import React, { useState } from 'react';
import {
  Compass,
  Footprints,
  Activity,
  BellRing,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Play,
  SkipForward,
  Sparkles,
  MousePointerClick,
  Pause,
  ShieldCheck,
  Sliders,
  Wind,
  Syringe,
  FileText,
  Stethoscope,
} from 'lucide-react';

export const TUTORIAL_STORAGE_KEY = 'studyai_nclex_tutorial_seen_v1';

/** Neutral, healthy training sample so the tutorial never previews actual exam vitals or alarms. */
export const TUTORIAL_SAMPLE_VITALS = {
  hr: 76,
  spo2: 98,
  bp: '118/74',
  rr: 16,
  etco2: 38,
  temp_c: 36.8,
  alarm_active: false,
  patient_status: 'PRACTICE_SAMPLE',
};

/** Neutral sample patient used for the 3D wristband & header pill during orientation. */
export const TUTORIAL_SAMPLE_PATIENT = {
  name: 'Alex Morgan (Practice)',
  age: 45,
  gender: 'M',
  dob: '1981-04-12',
  mrn: 'PRACTICE-100',
  allergies: ['No Known Practice Allergies (Check EHR in live exam)'],
};

/**
 * Station hover & sandbox metadata (generic across all 3D hospital scenarios — zero case spoilers).
 */
export const TUTORIAL_STATION_GUIDES = {
  bedside_monitor: {
    title: 'Bedside Monitor',
    badge: 'Vitals & Waveforms',
    hoverTip:
      'Power telemetry ON here first so live HR, SpO₂, BP, RR & EtCO₂ stream into your top-left HUD.',
    whatToLookFor:
      'Telemetry starts OFF at shift handoff. Powering on the monitor early reveals hypoxia, tachycardia, or hypotension before you intervene.',
  },
  wristband: {
    title: 'Patient Wristband (3D)',
    badge: 'Patient Safety Check',
    hoverTip:
      'Opens a rotatable 3D ID & allergy wristband so you can verify patient identity before giving care.',
    whatToLookFor:
      'Drag to spin the 3D vinyl wristband, match Name / DOB / MRN, and inspect colored allergy clasps.',
  },
  ehr_tablet: {
    title: 'EHR Workstation',
    badge: 'Chart, Allergies & MAR',
    hoverTip:
      'Review SBAR handoff notes, documented allergies, active MAR medication orders & recent labs.',
    whatToLookFor:
      'Always check Allergies and the MAR tab before administering or holding scheduled medications.',
  },
  hospital_bed: {
    title: 'Hospital Bed & Side Rails',
    badge: 'Positioning & Fall Safety',
    hoverTip:
      'Elevate head-of-bed (0°–60°) to support breathing and raise both bed side rails for fall safety.',
    whatToLookFor:
      'You can adjust bed elevation in the drawer OR click the circular pins directly on the left/right 3D bed rails.',
  },
  wall_oxygen: {
    title: 'Wall Gas Outlet',
    badge: 'Oxygen Delivery',
    hoverTip:
      'Select supplemental O₂ delivery (Nasal Cannula, Simple Mask, or Non-Rebreather) from the flowmeter.',
    whatToLookFor:
      'Match oxygen flow rate to respiratory severity—and remember O₂ alone will not fix an underlying medication cause.',
  },
  iv_pump: {
    title: 'IV Infusion Pump',
    badge: 'Active Drips & Fluids',
    hoverTip:
      'Inspect running PCA/IV infusions, pause unsafe drips, or initiate ordered crystalloid boluses.',
    whatToLookFor:
      'Check what medication is actively infusing into the patient’s IV line and whether it should be paused or adjusted.',
  },
  surgical_site: {
    title: 'Physical Assessment Pin',
    badge: 'Focused Exam & Video Cues',
    hoverTip:
      'Inspect focused anatomical sites, drains, tubes, and close-up clinical video clips at the bedside.',
    whatToLookFor:
      'Pulsing circular icon pins highlight physical exam areas or subtle visual changes on the patient.',
  },
  side_rail: {
    title: '3D Bed Side Rail',
    badge: 'Direct Bedside Action',
    hoverTip:
      'Click either bed rail pin directly to walk your nurse over and raise or lower fall protection.',
    whatToLookFor:
      'Raising side rails is a core admission safety check before performing bedside procedures.',
  },
};

export const TUTORIAL_HUD_TIPS = {
  timer: {
    title: 'Smart 05:00 Exam Clock',
    body: 'Counts down during the live scenario—and automatically PAUSES (amber badge) whenever your nurse walks between stations so movement never costs you time.',
  },
  vitals: {
    title: 'Live Vitals HUD',
    body: 'Starts in Standby. Once you walk to the Bedside Monitor and power it on, real-time vitals stay pinned here while you work anywhere in the room.',
  },
  walkbar: {
    title: 'Quick-Walk Station Dock',
    body: 'Prefer buttons over 3D pins? Click or tap any station pill along this bottom bar to walk your nurse straight there—ideal on phones and laptops.',
  },
  finish: {
    title: 'Finish & Gap Chart Button',
    body: 'During the real exam, click Finish once your patient is stabilized to lock your clinical sequence and proceed to the NCLEX follow-up questions.',
  },
};

const STEPS = [
  {
    id: 'explore',
    icon: Compass,
    eyebrow: 'Step 1 of 4 · Camera & Hover Pins',
    title: 'Look around & hover over room pins',
    desktopBody:
      'Drag anywhere in the 3D room to orbit the camera (scroll to zoom). Hover your cursor over any glowing mint pin—or HUD bar—to see what that equipment does.',
    touchBody:
      'Drag with one finger to look around the 3D room (pinch to zoom). Tap any station chip below to preview what each bedside station is used for.',
    checkLabelDesktop: 'Drag camera or hover any 3D station pin',
    checkLabelTouch: 'Drag camera or tap a station preview chip below',
  },
  {
    id: 'walk',
    icon: Footprints,
    eyebrow: 'Step 2 of 4 · Navigation & Timer Pause',
    title: 'Walk your nurse to a station',
    desktopBody:
      'Click the glowing Bedside Monitor pin in the 3D room (or click a station pill in the bottom bar). Watch the top-right clock—it automatically pauses while your nurse walks!',
    touchBody:
      'Tap Bedside Monitor in the 3D room or in the bottom station bar. Watch the top-right clock—it automatically pauses while your nurse walks!',
    checkLabelDesktop: 'Walk nurse to Bedside Monitor (or any station)',
    checkLabelTouch: 'Tap Bedside Monitor (or any station) to walk there',
  },
  {
    id: 'inspect',
    icon: Activity,
    eyebrow: 'Step 3 of 4 · Drawers & Live Vitals',
    title: 'Test a bedside action & check vitals',
    desktopBody:
      'When your nurse arrives, the station drawer opens on the right. Try clicking a practice action inside the drawer—like powering on sample vitals or elevating the 3D bed.',
    touchBody:
      'When your nurse arrives, the station sheet opens. Tap a practice action inside the drawer—like powering on sample vitals or elevating the 3D bed.',
    checkLabelDesktop: 'Click any practice button in a station drawer (or click a bed rail)',
    checkLabelTouch: 'Tap any practice action in a station drawer',
  },
  {
    id: 'cues',
    icon: BellRing,
    eyebrow: 'Step 4 of 4 · Clinical Cues & Finishing',
    title: 'Watch for patient cues, then finish',
    desktopBody:
      'In the real exam, your actions order builds your clinical gap chart. Watch for amber Bedside Cue alerts if the patient shifts, verify safety basics early, and click Finish when stabilized.',
    touchBody:
      'In the real exam, your action order builds your clinical gap chart. Watch for amber Bedside Cue alerts if the patient shifts, verify safety basics early, and tap Finish when stabilized.',
    checkLabelDesktop: 'Ready—everything resets cleanly when you start the 05:00 clock',
    checkLabelTouch: 'Ready—everything resets cleanly when you start the 05:00 clock',
  },
];

/**
 * Floating 4-step hands-on coach card + live hover tooltip banner during EXAM_STAGES.TUTORIAL.
 * Sits in the bottom-left corner on desktop (clear of top-left Vitals, center 3D bed, right Drawer,
 * and bottom Walk Dock) and collapses cleanly below the top bar on phones.
 */
export function TutorialCoachOverlay({
  stepIndex,
  onSetStep,
  progress,
  hoveredTarget,
  onSelectPreviewStation,
  onWalkToMonitor,
  onPreviewCueBanner,
  cuePreviewActive,
  onSkipTutorial,
  onStartRealExam,
  hasOpenDrawer,
  isPhone,
  isTouch,
}) {
  const [mobileCollapsed, setMobileCollapsed] = useState(false);
  const [selectedChip, setSelectedChip] = useState('bedside_monitor');

  const step = STEPS[stepIndex] || STEPS[0];
  const StepIcon = step.icon;

  const stepCompleted =
    stepIndex === 0
      ? progress.orbited || progress.hovered
      : stepIndex === 1
        ? progress.walked
        : stepIndex === 2
          ? progress.acted
          : true;

  // Resolve active hover info (either from hovering a 3D pin or hovering a HUD zone).
  // On Step 1 (stepIndex === 0), ALWAYS fall back to selectedChip on both desktop and touch so the
  // inline explainer slot stays permanently mounted at a fixed height (0px vertical layout shift -> 0 hover flicker!).
  let liveHoverCard = null;
  if (hoveredTarget) {
    if (hoveredTarget.startsWith('hud:')) {
      const hudKey = hoveredTarget.slice(4);
      liveHoverCard = TUTORIAL_HUD_TIPS[hudKey] || null;
    } else if (TUTORIAL_STATION_GUIDES[hoveredTarget]) {
      const g = TUTORIAL_STATION_GUIDES[hoveredTarget];
      liveHoverCard = { title: `${g.title} · ${g.badge}`, body: g.hoverTip };
    }
  }
  const stepOneFallbackGuide = TUTORIAL_STATION_GUIDES[selectedChip] || TUTORIAL_STATION_GUIDES.bedside_monitor;
  const stepOneExplainer =
    liveHoverCard || {
      title: `${stepOneFallbackGuide.title} · ${stepOneFallbackGuide.badge}`,
      body: stepOneFallbackGuide.hoverTip,
    };

  // On phones, if a station bottom-sheet drawer is open, auto-slim so both don't crowd the viewport
  const compactPhoneBar = isPhone && (mobileCollapsed || hasOpenDrawer);

  return (
    <>
      {/* Optional Sample Bedside Cue Banner (when previewed in Step 4) */}
      {cuePreviewActive && (
        <div
          style={{
            position: 'fixed',
            top: isPhone ? '88px' : '74px',
            left: hasOpenDrawer && !isPhone ? '252px' : '50%',
            transform: hasOpenDrawer && !isPhone ? 'none' : 'translateX(-50%)',
            zIndex: 46,
            width: isPhone
              ? 'calc(100vw - 24px)'
              : hasOpenDrawer
                ? 'min(450px, calc(100vw - 732px))'
                : 'min(480px, calc(100vw - 480px))',
            padding: '11px 16px',
            borderRadius: '16px',
            background: 'rgba(13, 24, 19, 0.96)',
            border: '1.5px solid #e8b04b',
            boxShadow: '0 16px 38px rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '11px', minWidth: 0 }}>
            <span
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'rgba(232, 176, 75, 0.18)',
                border: '1.5px solid #e8b04b',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                flexShrink: 0,
              }}
            >
              😮‍💨
            </span>
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: '10.5px',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  color: '#e8b04b',
                  textTransform: 'uppercase',
                }}
              >
                Sample Bedside Cue · Practice Preview
              </div>
              <div style={{ fontSize: '12.5px', color: '#eaf2ee', fontWeight: 700, marginTop: '1px' }}>
                In the real exam, alerts like this let you inspect close-up 3D &amp; video signs.
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onPreviewCueBanner}
            style={{
              padding: '5px 11px',
              borderRadius: '999px',
              background: '#1a2c25',
              border: '1px solid #2a4136',
              color: '#cde8a2',
              fontSize: '11.5px',
              fontWeight: 700,
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            Got it
          </button>
        </div>
      )}

      {/* Main Floating Guided Tutorial Coach Card (no backdrop-filter over active WebGL canvas -> zero GPU compositor flicker) */}
      <aside
        aria-label="Interactive simulation tutorial"
        style={
          isPhone
            ? {
                position: 'fixed',
                top: '84px',
                left: '10px',
                right: '10px',
                zIndex: 43,
                color: '#eaf2ee',
              }
            : {
                position: 'fixed',
                left: '20px',
                bottom: '112px',
                width: 'min(404px, calc(100vw - 40px))',
                zIndex: 43,
                color: '#eaf2ee',
              }
        }
      >
        {/* On Steps 2–4, render live hover tips in an out-of-flow callout above the card (pointerEvents: none) so the card height NEVER shifts by even 1px */}
        {!compactPhoneBar && stepIndex > 0 && liveHoverCard && (
          <div
            style={{
              position: 'absolute',
              bottom: 'calc(100% + 10px)',
              left: 0,
              right: 0,
              padding: '9px 13px',
              borderRadius: '14px',
              background: 'rgba(12, 26, 20, 0.98)',
              border: '1.5px solid rgba(205, 232, 162, 0.52)',
              boxShadow: '0 14px 32px rgba(0, 0, 0, 0.5)',
              pointerEvents: 'none',
            }}
          >
            <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#cde8a2' }}>
              {liveHoverCard.title}
            </div>
            <div style={{ fontSize: '11.5px', color: '#dcebe4', lineHeight: 1.42, marginTop: '2px' }}>
              {liveHoverCard.body}
            </div>
          </div>
        )}

        <div
          style={{
            borderRadius: isPhone ? '18px' : '20px',
            background: 'rgba(10, 20, 16, 0.98)',
            border: isPhone
              ? '1.5px solid #6fd1a9'
              : '1.5px solid rgba(111, 209, 169, 0.72)',
            boxShadow: isPhone
              ? '0 16px 40px rgba(0, 0, 0, 0.52)'
              : '0 20px 48px rgba(0, 0, 0, 0.55), 0 0 0 4px rgba(111, 209, 169, 0.10)',
            overflow: 'hidden',
          }}
        >
        {/* Top Header Strip: Step Progress + Skip Button */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            padding: compactPhoneBar ? '9px 12px' : '11px 15px',
            background: 'rgba(20, 44, 34, 0.85)',
            borderBottom: compactPhoneBar ? 'none' : '1px solid #1d3329',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
            <span
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                background: '#cde8a2',
                color: '#10241b',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Sparkles size={13} strokeWidth={2.5} />
            </span>
            <span
              style={{
                fontSize: '11.5px',
                fontWeight: 800,
                letterSpacing: '0.04em',
                color: '#cde8a2',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {compactPhoneBar ? `Tutorial (${stepIndex + 1}/4): ${step.title}` : step.eyebrow}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
            {isPhone && (
              <button
                type="button"
                onClick={() => setMobileCollapsed((c) => !c)}
                title={compactPhoneBar ? 'Expand tutorial card' : 'Minimize tutorial card'}
                style={{
                  height: '27px',
                  padding: '0 8px',
                  borderRadius: '999px',
                  background: '#11211a',
                  border: '1px solid #2a4136',
                  color: '#afc6bc',
                  fontSize: '11px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '3px',
                }}
              >
                {compactPhoneBar ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
                {compactPhoneBar ? 'Guide' : ''}
              </button>
            )}
            <button
              type="button"
              onClick={onSkipTutorial}
              style={{
                height: '27px',
                padding: '0 11px',
                borderRadius: '999px',
                background: 'rgba(255, 255, 255, 0.07)',
                border: '1px solid #2f4b3e',
                color: '#ddebe4',
                fontSize: '11.5px',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                whiteSpace: 'nowrap',
              }}
            >
              Skip tutorial <SkipForward size={11} />
            </button>
          </div>
        </div>

        {/* Full Coach Body */}
        {!compactPhoneBar && (
          <div style={{ padding: isPhone ? '12px 14px 13px' : '15px 17px 16px' }}>
            {/* Step Progress Dots */}
            <div style={{ display: 'flex', gap: '6px', marginBottom: '12px' }}>
              {STEPS.map((s, idx) => {
                const active = idx === stepIndex;
                const passed = idx < stepIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onSetStep(idx)}
                    aria-label={`Go to tutorial step ${idx + 1}`}
                    style={{
                      flex: 1,
                      height: '5px',
                      borderRadius: '999px',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      background: active
                        ? '#cde8a2'
                        : passed
                          ? '#6fd1a9'
                          : 'rgba(111, 209, 169, 0.18)',
                      transition: 'background 0.2s ease',
                    }}
                  />
                );
              })}
            </div>

            {/* Step Title & Explanation */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '11px' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '11px',
                  background: 'rgba(111, 209, 169, 0.14)',
                  border: '1px solid rgba(111, 209, 169, 0.4)',
                  color: '#6fd1a9',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: '1px',
                }}
              >
                <StepIcon size={17} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '15.5px', fontWeight: 800, color: '#ffffff', lineHeight: 1.25 }}>
                  {step.title}
                </div>
                <p
                  style={{
                    fontSize: '12.5px',
                    lineHeight: 1.5,
                    color: '#bfd4ca',
                    margin: '5px 0 0',
                  }}
                >
                  {isTouch ? step.touchBody : step.desktopBody}
                </p>
              </div>
            </div>

            {/* Touch-friendly Station Preview Chips on Step 1 (also handy on desktop!) */}
            {stepIndex === 0 && (
              <div
                className="no-scrollbar"
                style={{
                  display: 'flex',
                  gap: '6px',
                  overflowX: 'auto',
                  marginTop: '11px',
                  paddingBottom: '2px',
                }}
              >
                {[
                  ['bedside_monitor', 'Monitor'],
                  ['wristband', '3D Wristband'],
                  ['ehr_tablet', 'EHR Chart'],
                  ['hospital_bed', 'Bed & Rails'],
                  ['wall_oxygen', 'Wall O₂'],
                  ['iv_pump', 'IV Pump'],
                ].map(([id, label]) => {
                  const active =
                    hoveredTarget === id || (!hoveredTarget && selectedChip === id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onMouseEnter={() => {
                        setSelectedChip(id);
                        onSelectPreviewStation?.(id);
                      }}
                      onMouseLeave={() => onSelectPreviewStation?.(null)}
                      onClick={() => {
                        setSelectedChip(id);
                        onSelectPreviewStation?.(id);
                      }}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '999px',
                        background: active ? '#1a3d2e' : '#11211a',
                        border: active ? '1px solid #cde8a2' : '1px solid #243b31',
                        color: active ? '#cde8a2' : '#afc6bc',
                        fontSize: '11px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        flexShrink: 0,
                      }}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Quick Action Helper on Step 2 or Step 4 */}
            {stepIndex === 1 && !progress.walked && (
              <div style={{ marginTop: '11px' }}>
                <button
                  type="button"
                  onClick={onWalkToMonitor}
                  style={{
                    width: '100%',
                    height: '34px',
                    borderRadius: '10px',
                    background: 'rgba(111, 209, 169, 0.14)',
                    border: '1px dashed #6fd1a9',
                    color: '#cde8a2',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                  }}
                >
                  <MousePointerClick size={14} /> Walk nurse to Bedside Monitor now
                </button>
              </div>
            )}

            {stepIndex === 3 && (
              <div style={{ marginTop: '10px', display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  onClick={onPreviewCueBanner}
                  style={{
                    flex: 1,
                    height: '33px',
                    borderRadius: '10px',
                    background: cuePreviewActive ? 'rgba(232, 176, 75, 0.2)' : '#11211a',
                    border: '1px solid rgba(232, 176, 75, 0.55)',
                    color: '#fde68a',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {cuePreviewActive ? 'Hide Sample Patient Cue' : '😮‍💨 Preview Patient Cue Alert'}
                </button>
              </div>
            )}

            {/* Fixed-Height Explainer Box on Step 1 (permanently mounted -> 0px vertical shift on hover!) */}
            {stepIndex === 0 && (
              <div
                style={{
                  marginTop: '11px',
                  height: '72px',
                  padding: '9px 12px',
                  borderRadius: '12px',
                  background: 'rgba(20, 48, 37, 0.76)',
                  border: '1px solid rgba(205, 232, 162, 0.42)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: '11.5px',
                    fontWeight: 800,
                    color: '#cde8a2',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {stepOneExplainer.title}
                </div>
                <div
                  style={{
                    fontSize: '11.5px',
                    color: '#dcebe4',
                    lineHeight: 1.4,
                    marginTop: '2px',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {stepOneExplainer.body}
                </div>
              </div>
            )}

            {/* Hands-on Try-It Check Pill (fixed minHeight so completion copy swap never shifts layout) */}
            <div
              style={{
                marginTop: '11px',
                minHeight: '36px',
                padding: '7px 11px',
                borderRadius: '10px',
                background: stepCompleted ? 'rgba(111, 209, 169, 0.14)' : 'rgba(255, 255, 255, 0.04)',
                border: stepCompleted
                  ? '1px solid rgba(111, 209, 169, 0.45)'
                  : '1px solid #1d2e27',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '11.5px',
                color: stepCompleted ? '#cde8a2' : '#95afa3',
                fontWeight: 600,
              }}
            >
              <CheckCircle2
                size={14}
                color={stepCompleted ? '#6fd1a9' : '#526e61'}
                style={{ flexShrink: 0 }}
              />
              <span>
                {stepCompleted && stepIndex < 3
                  ? 'Nice! You tried this step—click Next or keep exploring.'
                  : isTouch
                    ? step.checkLabelTouch
                    : step.checkLabelDesktop}
              </span>
            </div>

            {/* Bottom Navigation Row: Back / Next / Start Timed Scenario */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                marginTop: '13px',
              }}
            >
              <button
                type="button"
                disabled={stepIndex === 0}
                onClick={() => onSetStep(Math.max(0, stepIndex - 1))}
                style={{
                  height: '36px',
                  padding: '0 12px',
                  borderRadius: '999px',
                  background: '#11211a',
                  border: '1px solid #2a4136',
                  color: stepIndex === 0 ? '#476155' : '#cfe2d9',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: stepIndex === 0 ? 'default' : 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  opacity: stepIndex === 0 ? 0.55 : 1,
                }}
              >
                <ChevronLeft size={14} /> Back
              </button>

              {stepIndex < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => onSetStep(stepIndex + 1)}
                  style={{
                    height: '36px',
                    padding: '0 18px',
                    borderRadius: '999px',
                    background: stepCompleted ? '#cde8a2' : '#1e4a38',
                    border: stepCompleted ? 'none' : '1px solid #6fd1a9',
                    color: stepCompleted ? '#0a1310' : '#eaf2ee',
                    fontSize: '12.5px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                  }}
                >
                  Next step <ChevronRight size={14} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onStartRealExam}
                  style={{
                    height: '38px',
                    padding: '0 20px',
                    borderRadius: '999px',
                    background: '#6fd1a9',
                    border: 'none',
                    color: '#0a1310',
                    fontSize: '13px',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    boxShadow: '0 8px 20px rgba(111, 209, 169, 0.28)',
                  }}
                >
                  <Play size={13} fill="#0a1310" /> Start Timed Scenario (05:00)
                </button>
              )}
            </div>
          </div>
        )}
        </div>
      </aside>
    </>
  );
}

/**
 * Spoiler-free interactive practice drawer shown when a candidate walks to any station during TUTORIAL mode.
 * Lets them test real 3D room responses (monitor waveforms, 3D bed elevation, side rails, 3D oxygen mask,
 * 3D wristband, sample EHR tabs) without revealing John Doe's actual clinical findings.
 */
export function TutorialStationSandboxBody({
  stationId,
  practice,
  onUpdatePractice,
  onOpenSampleWristband,
}) {
  const guide = TUTORIAL_STATION_GUIDES[stationId] || {
    title: 'Bedside Station',
    badge: 'Clinical Equipment',
    hoverTip: 'Inspect findings and perform bedside interventions here.',
    whatToLookFor: 'Review patient safety prerequisites before intervening.',
  };

  const btnStyle = (active) => ({
    width: '100%',
    padding: '11px 14px',
    borderRadius: '12px',
    background: active ? '#15382a' : '#11211a',
    border: active ? '1.5px solid #6fd1a9' : '1px solid #243b31',
    color: active ? '#cde8a2' : '#eaf2ee',
    fontSize: '13px',
    fontWeight: 700,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    textAlign: 'left',
  });

  return (
    <div style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* Practice Mode Banner */}
      <div
        style={{
          padding: '8px 12px',
          borderRadius: '11px',
          background: 'rgba(205, 232, 162, 0.12)',
          border: '1px solid rgba(205, 232, 162, 0.36)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        <span
          style={{
            fontSize: '11px',
            fontWeight: 800,
            letterSpacing: '0.05em',
            color: '#cde8a2',
            textTransform: 'uppercase',
          }}
        >
          Practice Sandbox · No Spoilers
        </span>
        <span style={{ fontSize: '11px', color: '#9ab6aa' }}>Resets on exam start</span>
      </div>

      {/* What this station is & What to look for */}
      <div
        style={{
          padding: '12px 14px',
          borderRadius: '14px',
          background: '#0d1a14',
          border: '1px solid #1d2e27',
        }}
      >
        <div style={{ fontSize: '11px', fontWeight: 800, color: '#6fd1a9', textTransform: 'uppercase' }}>
          What to look for in the real exam
        </div>
        <div style={{ fontSize: '13px', color: '#dcebe4', lineHeight: 1.5, marginTop: '5px' }}>
          {guide.whatToLookFor}
        </div>
      </div>

      {/* Station-Specific Interactive Practice Controls */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ fontSize: '11.5px', fontWeight: 800, color: '#8ca69b' }}>
          TRY A HANDS-ON PRACTICE ACTION:
        </div>

        {stationId === 'bedside_monitor' && (
          <>
            <button
              type="button"
              style={btnStyle(practice.monitorConnected)}
              onClick={() =>
                onUpdatePractice({ monitorConnected: !practice.monitorConnected }, 'bedside_monitor')
              }
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <Activity size={15} color="#6fd1a9" />
                {practice.monitorConnected
                  ? 'Practice Telemetry ON (See top-left HUD!)'
                  : 'Power On Practice Telemetry'}
              </span>
              <span style={{ fontSize: '11.5px', color: '#6fd1a9' }}>
                {practice.monitorConnected ? '98% SpO₂' : 'Standby'}
              </span>
            </button>
          </>
        )}

        {stationId === 'wristband' && (
          <>
            <button
              type="button"
              style={btnStyle(practice.verifiedId)}
              onClick={() => onUpdatePractice({ verifiedId: true }, 'wristband')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={15} color="#6fd1a9" />
                {practice.verifiedId ? '✓ Sample Patient ID Verified' : 'Verify Sample Patient ID'}
              </span>
              <span style={{ fontSize: '11.5px', color: '#6fd1a9' }}>PRACTICE-100</span>
            </button>
            <button
              type="button"
              style={btnStyle(false)}
              onClick={onOpenSampleWristband}
            >
              <span>Inspect 3D Rotating Wristband Close-Up</span>
              <span style={{ fontSize: '11.5px', color: '#cde8a2' }}>Open 3D →</span>
            </button>
          </>
        )}

        {stationId === 'ehr_tablet' && (
          <>
            <div style={{ display: 'flex', gap: '6px' }}>
              {[
                ['notes', 'SBAR Notes'],
                ['allergies', 'Allergies'],
                ['mar', 'Active MAR'],
              ].map(([tab, label]) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onUpdatePractice({ sampleEhrTab: tab }, 'ehr_tablet')}
                  style={{
                    flex: 1,
                    height: '34px',
                    borderRadius: '10px',
                    background: practice.sampleEhrTab === tab ? '#15382a' : '#11211a',
                    border:
                      practice.sampleEhrTab === tab ? '1.5px solid #6fd1a9' : '1px solid #243b31',
                    color: practice.sampleEhrTab === tab ? '#cde8a2' : '#afc6bc',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
            <div
              style={{
                padding: '11px 13px',
                borderRadius: '12px',
                background: '#11211a',
                border: '1px solid #1d2e27',
                fontSize: '12.5px',
                color: '#cfe2d9',
                lineHeight: 1.48,
              }}
            >
              {practice.sampleEhrTab === 'allergies' ? (
                <>
                  <strong style={{ color: '#cde8a2' }}>Sample Allergies Tab:</strong> Check here in
                  the live exam for beta-lactam / drug allergies and flag cross-reactive antibiotics!
                </>
              ) : practice.sampleEhrTab === 'mar' ? (
                <>
                  <strong style={{ color: '#cde8a2' }}>Sample MAR Tab:</strong> Review scheduled
                  antibiotics, opioid analgesics, and reversal agents (Hold vs. Administer).
                </>
              ) : (
                <>
                  <strong style={{ color: '#cde8a2' }}>Sample Handoff Notes:</strong> Read the
                  operative/admission summary here to frame your clinical priorities.
                </>
              )}
            </div>
          </>
        )}

        {stationId === 'hospital_bed' && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '7px' }}>
              {[
                [0, '0° Flat'],
                [30, '30° Semi'],
                [45, '45° High'],
              ].map(([ang, label]) => (
                <button
                  key={ang}
                  type="button"
                  onClick={() => onUpdatePractice({ bedAngle: ang }, 'hospital_bed')}
                  style={{
                    height: '38px',
                    borderRadius: '10px',
                    background: practice.bedAngle === ang ? '#15382a' : '#11211a',
                    border:
                      practice.bedAngle === ang ? '1.5px solid #6fd1a9' : '1px solid #243b31',
                    color: practice.bedAngle === ang ? '#cde8a2' : '#eaf2ee',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              type="button"
              style={btnStyle(practice.leftRailUp && practice.rightRailUp)}
              onClick={() => {
                const next = !(practice.leftRailUp && practice.rightRailUp);
                onUpdatePractice({ leftRailUp: next, rightRailUp: next }, 'hospital_bed');
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <Sliders size={15} color="#6fd1a9" />
                {practice.leftRailUp && practice.rightRailUp
                  ? '✓ Both 3D Bed Side Rails Raised'
                  : 'Raise Both 3D Bed Side Rails'}
              </span>
              <span style={{ fontSize: '11.5px', color: '#6fd1a9' }}>Fall Safety</span>
            </button>
          </>
        )}

        {stationId === 'wall_oxygen' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '7px' }}>
            {[
              [null, 'Room Air (Off)'],
              ['Nasal Cannula (4 L/min)', 'Nasal Cannula 4L'],
              ['Simple Mask (8 L/min)', 'Simple Mask 8L'],
              ['Non-Rebreather (15 L/min)', 'Non-Rebreather 15L'],
            ].map(([dev, label]) => (
              <button
                key={label}
                type="button"
                onClick={() => onUpdatePractice({ o2Device: dev }, 'wall_oxygen')}
                style={{
                  padding: '10px 11px',
                  borderRadius: '11px',
                  background: practice.o2Device === dev ? '#15382a' : '#11211a',
                  border:
                    practice.o2Device === dev ? '1.5px solid #6fd1a9' : '1px solid #243b31',
                  color: practice.o2Device === dev ? '#cde8a2' : '#eaf2ee',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <Wind size={13} color="#6fd1a9" style={{ marginBottom: '3px', display: 'block' }} />
                {label}
              </button>
            ))}
          </div>
        )}

        {stationId === 'iv_pump' && (
          <button
            type="button"
            style={btnStyle(practice.pcaPaused)}
            onClick={() => onUpdatePractice({ pcaPaused: !practice.pcaPaused }, 'iv_pump')}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <Syringe size={15} color="#6fd1a9" />
              {practice.pcaPaused ? '✓ Sample IV Infusion Paused' : 'Test Pausing IV Infusion Pump'}
            </span>
            <span style={{ fontSize: '11.5px', color: '#6fd1a9' }}>
              {practice.pcaPaused ? 'Paused' : 'Running'}
            </span>
          </button>
        )}

        {stationId === 'surgical_site' && (
          <button
            type="button"
            style={btnStyle(practice.physicalChecked)}
            onClick={() =>
              onUpdatePractice({ physicalChecked: !practice.physicalChecked }, 'surgical_site')
            }
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <Stethoscope size={15} color="#6fd1a9" />
              {practice.physicalChecked
                ? '✓ Sample Focused Inspection Logged'
                : 'Test Focused Physical Inspection'}
            </span>
            <span style={{ fontSize: '11.5px', color: '#6fd1a9' }}>Bedside Exam</span>
          </button>
        )}
      </div>
    </div>
  );
}
