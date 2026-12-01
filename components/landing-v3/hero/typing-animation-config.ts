export const TYPING_ANIMATION = {
  typeSpeed: 70,
  deleteSpeed: 35,
  pauseDelay: 1800,
  restartDelay: 500,
  cursorDuration: 1,
  delay: 400,
  viewport: { amount: 0.3, margin: "0px 0px -80px 0px" } as const,
};

export const HYDRATION_STORE = {
  subscribe: () => () => {},
  getSnapshot: () => true,
  getServerSnapshot: () => false,
};

export const TYPING_CONTROL_COPY = {
  pause: "Pause typing",
  resume: "Resume typing",
};