import { scheduleJob } from "node-schedule";
import { start } from "./task";
import { listen } from "./listen";

export function job() {
  start();
  // 每分钟执行一次
  scheduleJob("* * * * *", function () {
    start();
  });
  listen();
}
