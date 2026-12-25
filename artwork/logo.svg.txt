import React from "react";

export default function Loader() {
  return (
    <div className="loader" aria-hidden="true">
    <svg className="loader-wipe" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <path className="wipe wipe-orange" d="M-300 -100 C 200 300, 500 -50, 800 300 S 1300 700, 1900 500" />
      <path className="wipe wipe-pink" d="M1900 -100 C 1400 300, 1100 -50, 800 300 S 300 700, -300 500" />
    </svg>
    <div className="loader-logo"><svg className="loader-mark logo-svg" viewBox="-6 -6 738 112"><path className="lg lg-0" d="M4 8 H30 C56 8 66 42 48 47 C30 52 28 18 52 12 C64 9 78 8 96 8" /><path className="lg lg-0" d="M49 47 V100" /><path className="lg lg-1" d="M170 8 H112 V100 H170" /><path className="lg lg-1" d="M112 54 H162" /><path className="lg lg-2" d="M196 3 V100 H252" /><path className="lg lg-3" d="M332 8 H274 V100 H332" /><path className="lg lg-3" d="M274 54 H324" /><path className="lg lg-4" d="M414 22 C408 11 398 5 386 5 C370 5 359 15 359 29 C359 59 417 45 417 74 C417 90 403 100 386 100 C372 100 361 93 355 81" /><path className="lg lg-5" d="M470 100 L506 5 L542 100" /><path className="lg lg-5" d="M483 68 H529" /><path className="lg lg-6" d="M562 8 V100 H588 C618 100 636 80 636 53 C636 26 618 8 588 8 H562" /><path className="lg lg-7" d="M714 22 C708 11 698 5 686 5 C670 5 659 15 659 29 C659 59 717 45 717 74 C717 90 703 100 686 100 C672 100 661 93 655 81" /></svg></div>
  </div>
  );
}
