type RouterLike = {
  MainRunningApp?: { appid?: string | number } | undefined;
  WindowStore?: { GamepadUIMainWindowInstance?: { m_history?: { location?: { pathname?: string } } } };
} | undefined;

/** Steam appid of the game the user is playing, else the one whose library page is open. */
export function viewedAppId(router: RouterLike): string | undefined {
  try {
    const running = router?.MainRunningApp?.appid;
    if (running !== undefined && /^\d+$/.test(String(running)) && Number(running) > 0) return String(running);
    // m_history is not in the typed API; it is the Gamepad UI's route history.
    const path = router?.WindowStore?.GamepadUIMainWindowInstance?.m_history?.location?.pathname ?? "";
    return /^\/library\/app\/(\d+)(?:\/|$)/.exec(path)?.[1];
  } catch {
    return undefined;
  }
}
