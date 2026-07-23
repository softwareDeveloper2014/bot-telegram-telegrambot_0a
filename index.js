//пароль админа
//const ADMIN_ADD_PASSWORD = "53616c7465645f5f93c5d5bd946a7683b2d92808d208290a155289411572cd4c69a0fd49c4ec9cc62821834d2956b33ceedc8b80fd3c6c79ba9e05ab4ace6a5240d2a48a102cd4c1d72c09dff698f8b64d1368d46a71c98dc4d8c2018652d827e64c4b6cae02092305ef039edca01e83";//"параноидальный" пароль по умолчанию. установите свой
const ADMIN_ADD_PASSWORD = "32dSAADadS_3";

const { Composer, Markup } = require("telegraf");
const Telegraf = require("telegraf");
const { Keyboard } = require("telegram-keyboard");

const botCfg = require("./src/botConfig.json");
const txt = require("./src/langRu_RU.json");
const Application = require("./src/a/Application");

const DS = require("./src/dataStorage");
const LOG = require("./src/LOG");

let bot;

let ds = new DS(
  "db\\db.json",
  "db\\admin.json",
  "db\\copywriters.json",
  "db\\topics.json",
  "db\\messagesLog.json",
  "db\\vacanciesLog.json",
  "db\\userInqueryLog.json",
  "db\\userTechInfo.json",
  "db\\userSuggestionsLog.json",
  dbIsReadyCb
);

function dbIsReadyCb() {
  bot = new Telegraf(botCfg.BOT_TOKEN);

  //bot.catch((err) => { LOG.log('err:', err) })

  let app = new Application(botCfg, bot, ds, txt, ADMIN_ADD_PASSWORD);
  app.startup();
}

//ctx.replyWithHTML
