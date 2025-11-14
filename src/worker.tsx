import { render, route } from "rwsdk/router";
import { defineApp } from "rwsdk/worker";

import { Document } from "@/app/Document";
import { setCommonHeaders } from "@/app/headers";
import { NotesList } from "@/app/pages/NotesList";
import { NoteView } from "@/app/pages/NoteView";
import { NewNote } from "@/app/pages/NewNote";

export type AppContext = {};

export default defineApp([
  setCommonHeaders(),
  ({ ctx }) => {
    // setup ctx here
    ctx;
  },
  render(Document, [
    route("/", NotesList),
    route("/new", NewNote),
    route("/note/:id", NoteView),
  ]),
]);
