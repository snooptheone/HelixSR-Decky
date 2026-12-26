import { test } from "node:test";
import assert from "node:assert/strict";

import { viewedAppId } from "../src/viewedGame.ts";

const page = pathname => ({ WindowStore: { GamepadUIMainWindowInstance: { m_history: { location: { pathname } } } } });

test("running game wins over the open page", () => {
  assert.equal(viewedAppId({ MainRunningApp: { appid: "2054970" }, ...page("/library/app/1") }), "2054970");
});

test("open library page is used when nothing runs", () => {
  assert.equal(viewedAppId(page("/library/app/1593500")), "1593500");
  assert.equal(viewedAppId(page("/library/app/1593500/achievements")), "1593500");
});

test("other routes and missing router give nothing", () => {
  assert.equal(viewedAppId(page("/library/home")), undefined);
  assert.equal(viewedAppId(page("/library/app/abc")), undefined);
  assert.equal(viewedAppId({ MainRunningApp: { appid: "0" } }), undefined);
  assert.equal(viewedAppId(undefined), undefined);
});
