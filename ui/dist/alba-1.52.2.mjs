import { jsx as a, jsxs as r, Fragment as ea } from "react/jsx-runtime";
import Io, { MessageCircle as ut, Layers as Kn, FileText as Eo, Globe as Yn, Folder as Xt, Sparkles as Qn, GitBranch as Lo, Car as Po, Bike as qo, Moon as Do, Sun as Bo, Cloud as Oo, Shield as Ho, Palette as Ro, Wrench as jo, Leaf as _o, Lightbulb as Go, Dumbbell as Wo, Gamepad2 as $o, Building2 as Uo, Wallet as Vo, Coffee as Ko, Plane as Yo, Music as Qo, Camera as Zo, ShoppingCart as Jo, GraduationCap as Xo, Book as er, Rocket as ar, Code as tr, Star as nr, Heart as or, Users as rr, User as ir, Home as sr, Briefcase as lr, Pipette as cr, Sunrise as Nt, Info as dr, Check as Ht, BellRing as pr, Archive as Rt, ThumbsUp as ur, ThumbsDown as mr, X as Zn, Plug as jt, RotateCcw as Yt, Trash2 as An, Plus as Tt, RefreshCw as hr, Pause as gr, Play as br, Bell as Nn, ExternalLink as _t, CornerDownLeft as fr, Pencil as xr } from "lucide-react";
import { useState as B, useEffect as ae, useRef as I, useLayoutEffect as Gt } from "react";
import { useAppApi as mt, useNotify as Jn, useChatLauncher as en, ChatEmbed as vr } from "@kirocrew/app-sdk";
const aa = (e) => ({ size: p = 16, ...u }) => /* @__PURE__ */ a("svg", { viewBox: "0 0 24 24", width: p, height: p, fill: "currentColor", "aria-hidden": !0, ...u, children: /* @__PURE__ */ a("path", { d: e }) }), yr = aa("M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"), kr = aa("M18.316 5.684H24v12.632h-5.684V5.684zM5.684 24h12.632v-5.684H5.684V24zM18.316 5.684V0H1.895A1.894 1.894 0 0 0 0 1.895v16.421h5.684V5.684h12.632zm-7.207 6.25v-.065c.272-.144.5-.349.687-.617s.279-.595.279-.982c0-.379-.099-.72-.3-1.025a2.05 2.05 0 0 0-.832-.714 2.703 2.703 0 0 0-1.197-.257c-.6 0-1.094.156-1.481.467-.386.311-.65.671-.793 1.078l1.085.452c.086-.249.224-.461.413-.633.189-.172.445-.257.767-.257.33 0 .602.088.816.264a.86.86 0 0 1 .322.703c0 .33-.12.589-.36.778-.24.19-.535.284-.886.284h-.567v1.085h.633c.407 0 .748.109 1.02.327.272.218.407.499.407.843 0 .336-.129.614-.387.832s-.565.327-.924.327c-.351 0-.651-.103-.897-.311-.248-.208-.422-.502-.521-.881l-1.096.452c.178.616.505 1.082.977 1.401.472.319.984.478 1.538.477a2.84 2.84 0 0 0 1.293-.291c.382-.193.684-.458.902-.794.218-.336.327-.72.327-1.149 0-.429-.115-.797-.344-1.105a2.067 2.067 0 0 0-.881-.689zm2.093-1.931l.602.913L15 10.045v5.744h1.187V8.446h-.827l-2.158 1.557zM22.105 0h-3.289v5.184H24V1.895A1.894 1.894 0 0 0 22.105 0zm-3.289 23.5l4.684-4.684h-4.684V23.5zM0 22.105C0 23.152.848 24 1.895 24h3.289v-5.184H0v3.289z"), wr = aa("M12.01 1.485c-2.082 0-3.754.02-3.743.047.01.02 1.708 3.001 3.774 6.62l3.76 6.574h3.76c2.081 0 3.753-.02 3.742-.047-.005-.02-1.708-3.001-3.775-6.62l-3.76-6.574zm-4.76 1.73a789.828 789.861 0 0 0-3.63 6.319L0 15.868l1.89 3.298 1.885 3.297 3.62-6.335 3.618-6.33-1.88-3.287C8.1 4.704 7.255 3.22 7.25 3.214zm2.259 12.653-.203.348c-.114.198-.96 1.672-1.88 3.287a423.93 423.948 0 0 1-1.698 2.97c-.01.026 3.24.042 7.222.042h7.244l1.796-3.157c.992-1.734 1.85-3.23 1.906-3.323l.104-.167h-7.249z"), Cr = aa("M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z"), Sr = aa("M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"), zr = aa("M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"), Ar = aa("M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z"), Nr = aa("M2.886 4.18A11.982 11.982 0 0 1 11.99 0C18.624 0 24 5.376 24 12.009c0 3.64-1.62 6.903-4.18 9.105L2.887 4.18ZM1.817 5.626l16.556 16.556c-.524.33-1.075.62-1.65.866L.951 7.277c.247-.575.537-1.126.866-1.65ZM.322 9.163l14.515 14.515c-.71.172-1.443.282-2.195.322L0 11.358a12 12 0 0 1 .322-2.195Zm-.17 4.862 9.823 9.824a12.02 12.02 0 0 1-9.824-9.824Z"), Tr = aa("M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"), Mr = aa("M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"), Fr = aa("M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5zm2.2.2 6.8 5 6.8-5-.2-.2H5.4zM19 8.9l-6.4 4.7a1 1 0 0 1-1.2 0L5 8.9v8.6c0 .3.2.5.5.5h13c.3 0 .5-.2.5-.5z"), Ir = aa("M14.5 4a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM18.5 9.5H21a1 1 0 0 1 1 1V15a3 3 0 0 1-3 3 3 3 0 0 1-.5-.05zM3 9.5h11.5a1 1 0 0 1 1 1V16a5 5 0 0 1-5 5h-3.5A5 5 0 0 1 3 16zm4.5 2v1.7H6v1.5h1.5V18H9v-3.3h1.5v-1.5H9v-1.7z"), Er = aa("M7.529 8.753h-.705v.941h.706c.376 0 .565-.188.565-.471-.001-.329-.236-.47-.566-.47zm-3.2.282c0-.235-.188-.329-.471-.329h-.705v.706h.659c.329-.047.517-.141.517-.377zm6.212 1.13h.847l-.423-1.083zm-6.588 0h-.847v.706h.847c.329 0 .518-.141.518-.376s-.189-.33-.518-.33zM0 0v24h24V0H0zm8.424 3.012h3.435v.941h-1.176v2.965H9.6V3.953H8.424v-.941zm-.236 0v.894h-2.07v.612H8v.847H6.118v.612h2.118v.941H5.082l-.047-3.906h3.153zm-2.635 7.623c0 .659-.565 1.082-1.459 1.082H2.071V7.812h2.023c.471 0 .847.141 1.082.329.142.141.236.377.236.659 0 .471-.235.706-.612.894.471.141.753.424.753.941zM2.682 5.647c.188.235.376.376.612.376.282 0 .424-.188.424-.565V2.965H4.8v2.494c0 .471-.141.847-.376 1.082s-.612.377-1.083.377c-.706.047-1.082-.236-1.364-.612l.705-.659zm8.377 15.341H2.071v-1.506h8.988v1.506zm.894-9.223l-.282-.706h-1.506l-.282.706h-1.13l.02-.047h-.679l-.8-1.176h-.47v1.176H5.741V7.812h1.835c.612 0 .988.141 1.271.424.235.235.329.518.329.894 0 .612-.329.988-.8 1.224l.605.878 1.465-3.419h1.035l1.647 3.953h-1.175zm2.4-.047h-1.082V7.812h1.082v3.906zm3.953 0h-.941L15.718 9.6v2.165h-1.082V7.812h.988l1.6 2.071V7.812h1.082v3.906zm1.929.047a2.488 2.488 0 0 1-1.835-.612l.612-.706c.376.329.8.471 1.271.471.282 0 .471-.094.471-.282s-.141-.235-.659-.376c-.847-.188-1.459-.424-1.459-1.224 0-.706.565-1.271 1.506-1.271.659 0 1.176.188 1.6.518l-.565.753c-.377-.236-.753-.377-1.083-.377-.282 0-.376.094-.376.235 0 .188.141.235.659.376.894.188 1.459.471 1.459 1.224-.001.8-.612 1.271-1.601 1.271z"), Lr = aa("M21 0H3C1.343 0 0 1.343 0 3v18c0 1.656 1.343 3 3 3h18c1.656 0 3-1.344 3-3V3c0-1.657-1.344-3-3-3zM10.44 18.18c0 .795-.645 1.44-1.44 1.44H4.56c-.795 0-1.44-.645-1.44-1.44V4.56c0-.795.645-1.44 1.44-1.44H9c.795 0 1.44.645 1.44 1.44v13.62zm10.44-6c0 .794-.645 1.44-1.44 1.44H15c-.795 0-1.44-.646-1.44-1.44V4.56c0-.795.646-1.44 1.44-1.44h4.44c.795 0 1.44.645 1.44 1.44v7.62z"), Pr = ["it", "en", "es", "fr", "de", "pt"], Qt = () => {
  try {
    return document.documentElement.lang || navigator.language || "en";
  } catch {
    return "en";
  }
};
function Xn(e) {
  const p = e.slice(0, 2).toLowerCase();
  return Pr.includes(p) ? p : "en";
}
const qr = {
  it: {
    today: "Oggi",
    connections: "Fonti",
    emptyTitle: (e) => `Nessun riepilogo per ${e || "questo spazio"}`,
    emptyBody: 'Parte da solo alle 8:00 nei giorni feriali. Per averlo subito apri Cmd+K e scegli "Alba · Run now". Quando è pronto compare qui, non in chat.',
    loading: "Carico…",
    emptyTab: "vuoto",
    moreIcons: "Altre icone",
    iconSearch: "Cerca un’icona…",
    close: "Chiudi",
    focusTitle: "Focus",
    focusNone: "Aggiungi un account a questo profilo per scrivere cosa deve cercare Alba.",
    focusReset: "Ripristina",
    aboutTitle: "Chi sei",
    aboutHint: "Una riga su chi sei e di cosa ti occupi: aiuta Alba a capire cosa conta davvero per te, nel brief, nei suggerimenti LinkedIn e nei riepiloghi Slack.",
    aboutPh: "Es. Gestisco un piccolo studio di progettazione, seguo clienti e fornitori e la sera organizzo un gruppo di lettura.",
    showUnused: (e) => `+ ${e} connessioni non usate`,
    hideUnused: "Nascondi le non usate",
    folderPh: "/percorso/della/cartella",
    heroPre: "L'alba di",
    secPush: "Spingi il lavoro avanti",
    secTodos: "Cose da fare",
    secUpdates: "Novità",
    go: "Ci penso",
    footMade: "Preparato per te da Alba usando",
    footApps: "le tue app",
    unread: "Non letti",
    done: "Fatto",
    freqTitle: "Quando leggere {app}",
    freqEvery: "Ogni brief",
    freqWeekly: "Solo nei giorni scelti",
    freqOff: "Mai",
    freqHint: "Nei giorni non scelti la fonte resta fuori dal brief.",
    avStatus: "Stato",
    schedTitle: "Quando parte il brief",
    schedHint: "Parte da quest'ora nei giorni scelti. Se il computer è spento, parte appena lo accendi.",
    schedTime: "Ora",
    regen: "Aggiorna brief",
    regenOn: "In corso…",
    regenErr: "Non riuscito: riprova",
    late: "in ritardo",
    ageDays: (e) => e === 1 ? "da ieri" : `da ${e} giorni`,
    parked: "Da riguardare",
    completed: (e) => `Completate (${e})`,
    dismiss: "Non serve più",
    archiveTask: "Archivia",
    archiveAll: "Archivia tutte",
    reopen: "Riapri",
    viaSource: "risolta dalla fonte",
    noTasks: "Niente in sospeso.",
    chooseIcon: "Scegli icona",
    renameSpace: "Rinomina",
    manageSpaces: "Gestisci spazi",
    pickSpaceHint: "Seleziona uno spazio nella barra in basso per cambiarne l'icona",
    chooseColor: "Scegli colore",
    openIn: (e) => `Apri in ${e}`,
    dragHint: "Trascina le icone dei profili nella barra in basso per riordinarli.",
    remToChat: "Questa è una domanda per la chat completa: ti apro quella.",
    cluck: "Coccodè!",
    teasers: ["Coccodè… ti è venuto in mente qualcosa?", "Ti è venuto in mente qualcosa da non dimenticare?", "Ehi… hai un attimo?", "Ho buona memoria, sai?", "Dimmi pure, intanto il brief è a posto.", "Qualcosa che domani ti servirà ricordare?"],
    teaseLate: (e) => e === 1 ? "C’è una cosa che aspetta da qualche giorno…" : `Ci sono ${e} cose che aspettano da qualche giorno…`,
    teasePending: (e) => e === 1 ? "Ho ancora una cosa da ricordarti, ma non ti dico quale." : `Ho ancora ${e} cose da ricordarti, ma non ti dico quali.`,
    teaseFresh: "Nel brief di oggi ti ho lasciato un pensiero.",
    chatPlaceholder: "Scrivi ad Alba…",
    chatUnavailable: "Non riesco ad aprire la chat qui. Crew potrebbe chiedere di autorizzare Alba a usare la chat.",
    chatBack: "Promemoria",
    chatOpenCrew: "Apri in Crew",
    goLines: ["Ci penso", "→"],
    chatAbout: "Avvia una chat su questo",
    chatHint: "Scrivi come parli, anche “tra 3 giorni devo chiamare il dentista”. Se qualcosa non mi è chiaro, te lo chiedo io.",
    remAsk: "Quando te lo ricordo?",
    remAskPh: "es. domani, tra 3 giorni, lunedì",
    remHint: "Scrivi come parli: “tra 3 giorni devo chiamare il dentista”.",
    remTalk: "Parla con Alba",
    remTitle: "Alba ti ricorda",
    remHello: "Cosa devo ricordarti?",
    remPlaceholder: "Ricordami che tra 3 giorni devo…",
    remNext: "Nel prossimo brief",
    remPick: "Un giorno preciso",
    remSaved: (e) => `Fatto: te lo ricordo ${e}.`,
    remNextLabel: "nel brief di domani",
    remOnDay: (e) => `nel brief di ${e}`,
    remPending: "Te lo ricorderò",
    remDelete: "Togli",
    remSince: (e) => `chiesto il ${e}`,
    ghOrgTitle: "Organizzazioni GitHub",
    ghOrgExclude: "Tutte tranne queste",
    ghOrgInclude: "Solo queste",
    ghOrgPh: "es. org1, org2",
    ghOrgHint: "Filtra le notifiche di questo account per organizzazione. Lascia vuoto per non filtrare.",
    liCoTitle: "Pagina aziendale",
    liCoPh: "es. acme",
    liCoHint: "Scrivi solo il nome della pagina, non l'URL intero: se la pagina è linkedin.com/company/acme/, scrivi solo acme.",
    liCoProfile: "Solo il profilo personale",
    liCoBoth: "Profilo e pagina aziendale",
    liCoOnly: "Solo la pagina aziendale",
    folderName: "Cartella locale",
    defaultSpaces: ["Lavoro", "Personale"],
    voteUp: "Più così",
    voteDown: "Meno così",
    goDone: "Avviato",
    patTitle: "File da leggere",
    patInclude: "Solo questi (es. *.md, note/*)",
    patExclude: "Mai questi (es. *.log, archivio/*)",
    patHint: "Pattern separati da virgole. Lascia vuoti entrambi per leggere tutto.",
    webTitle: "Cosa seguire",
    webFree: "Ricerca libera, dal mio profilo e dal focus",
    webSites: "Solo questi siti",
    webSitesPh: "es. example.com, another.org",
    webBlockPh: "Mai da: siti o parole, es. example.com, gossip",
    webHint: "La ricerca libera cerca notizie su quello che hai scritto nel profilo e nel focus di questa app. Con un elenco, legge solo quei siti.",
    webPh: "Dai un nome, es. Notizie di settore",
    snailLines: ["Ciao Alba, tutto bene quassù?", "Passavo di qui, tutto tranquillo?", "Che bella giornata per un giro, no?", "Ho fatto un bel viaggio per arrivare fin qui, sai?", "Il prato dietro l'angolo oggi è affollato."],
    snailReplies: ["Coccodè, tutto a posto qui!", "Sì, giornata tranquilla finora.", "Anche per me, sto giusto facendo due passi.", "Beh, sei più lenta di me ma arrivi sempre!", "Qui tranquillo, vieni pure quando vuoi."],
    profile: "Profilo",
    deleteSpace: "Elimina profilo",
    bannerSub: "Cosa devi sapere oggi, in una pagina",
    bannerDays: "Lun–Ven",
    bannerAccounts: "account",
    bannerApps: "app",
    bannerSpaces: "spazi",
    connTitle: "Fonti",
    connSub: (e) => `${e} account collegati. Scegli uno spazio, poi aggiungi gli account: finiscono lì. Le credenziali non si inseriscono qui: l'accesso si fa dall'integrazione di Crew o dal browser.`,
    all: "Tutti",
    newSpace: "+ Nuovo spazio",
    delSpace: "Elimina questo spazio (è vuoto)",
    addTo: (e) => `Aggiungi a ${e}…`,
    createFirst: "Crea prima uno spazio",
    pause: "Metti in pausa",
    resume: "Riattiva",
    remove: "Rimuovi",
    add: "Aggiungi",
    integration: "integrazione",
    page: "pagina aperta",
    readFail: "Non riesco a leggere le connessioni salvate.",
    saveFail: "Salvataggio non riuscito.",
    chatFail: "Non riesco ad aprire la chat da qui.",
    staleSources: "Alcune fonti non si sono aggiornate in tempo: il brief potrebbe non essere aggiornato.",
    healthFailed: "Il controllo degli accessi non è riuscito oggi, dopo più tentativi.",
    icalNote: "Calendario iCal: gli eventi ricorrenti non vengono espansi, vedi solo la prima occorrenza.",
    apps: { web: "Notizie dal web sui tuoi temi", gmail: "Posta in arrivo, non letti e con stella", calendar: "Riunioni e impegni di oggi", drive: "File modificati di recente", slack: "Menzioni, DM e canali scelti", discord: "Letto dalla pagina aperta, senza bot", jira: "Issue assegnate a te", confluence: "Pagine che osservi", folder: "Cerca quello che scrivi nel focus", claudecode: "Riprendi da dove avevi lasciato", kiro: "Riprendi da dove avevi lasciato", googlechat: "Messaggi diretti e tag", linkedin: "Statistiche e inviti", notion: "Pagine e aggiornamenti", linear: "Issue assegnate", trello: "Schede assegnate e scadenze", outlook: "Posta Outlook, non letti e riunioni", teams: "Chat e canali di Teams, menzioni", telegram: "Messaggi e chat scelte (sola lettura)", youtrack: "Issue assegnate e in scadenza", github: "Notifiche e pull request" },
    connect: "Collega",
    chatReset: "Nuova conversazione",
    chatResetOld: "Ho aperto una conversazione nuova. La vecchia resta nella lista delle chat di Crew, ma non la riapro più.",
    lnkUrl: "Indirizzo (https://nome.youtrack.cloud)",
    lnkToken: "Token permanente",
    lnkGo: "Collega",
    lnkOk: "Collegato · {n} issue",
    lnkNo: "Da collegare",
    lnkOff: "Scollega",
    lnkSafe: "Il token va nel deposito segreti del sistema (Portachiavi, Gestione credenziali o Secret Service): non finisce nei file di Alba e l'agente non lo vede mai.",
    lnkSync: "Aggiorna ora",
    lnkRO: "Sola lettura",
    lnkWeak: "Nessun deposito segreti trovato: il token resta in un file privato nella tua cartella utente (meno sicuro). Su Linux installa libsecret-tools.",
    gId: "ID client Google (…apps.googleusercontent.com)",
    gSecret: "Segreto client Google",
    gSign: "Accedi con Google",
    gWait: "In attesa dell'accesso nella scheda di Google…",
    gHow: "Una volta sola: in Google Cloud Console abilita la Gmail API e crea un ID client OAuth di tipo «App desktop», poi incolla qui ID e segreto. Alba chiede solo la lettura della posta.",
    bLogin: "Accedi con il browser",
    bMsg: "Apri nel browser di Crew la pagina di {app} per l'account {acc} (profilo {sp}), aspetta che io faccia l'accesso (ti passo io il controllo) e, quando vedi la vista principale (per esempio la posta in arrivo o il calendario), avvisami. Non cliccare su nulla che modifichi qualcosa e non leggere ancora nulla. [alba-login:{key}]",
    stOk: "Verificato {t}",
    stOld: "Da verificare ({t})",
    stSignin: "Accesso scaduto: riaccedi",
    stErr: "Errore nel controllo",
    stNever: "Mai verificato",
    stCheck: "Verifica ora",
    stCheckMsg: "Controlla ora l'accesso di {app} per l'account {acc} (profilo {sp}) seguendo la skill alba-health. [alba-health:{key}:{id}]",
    stBusy: "Controllo in corso…",
    loginHint: "Se la scheda di accesso sicura non compare qui sotto, aprila in Crew.",
    loginOpen: "Apri la scheda di accesso",
    secNo: "Credenziale non ancora inserita",
    secYes: "Credenziale presente: premi Verifica",
    secVerify: "Verifica",
    secCopy: "Copia comando",
    secCopied: "Copiato",
    secSafe: "Una volta sola, sul tuo computer. La password non passa da Alba né dall'agente: la digiti al prompt nascosto del Terminale e va nel deposito segreti del sistema.",
    secGmail: "1) Attiva la verifica in due passaggi sul tuo account Google. 2) Crea una password per le app (nome: Alba). 3) Copia il comando, incollalo nel Terminale e digita la password. 4) Torna qui e premi Verifica.",
    secCal: "1) In Google Calendar apri le impostazioni del calendario > Integra il calendario > Indirizzo segreto in formato iCal e copialo. 2) Copia il comando, incollalo nel Terminale e incolla l'indirizzo. 3) Torna qui e premi Verifica.",
    secLinkApp: "Password per le app",
    secLinkCal: "Impostazioni calendario",
    secPhGmail: "Incolla qui la password per le app",
    secPhCal: "Incolla qui l'indirizzo segreto iCal",
    secSave: "Salva e verifica",
    secAsk: "Chiedi ad Alba",
    secGuide: "Ti guido io nei passi. Incolla il valore solo nel campo qui sotto, mai in chat: va nel deposito segreti del sistema e l'agente non lo vede.",
    secAskMsg: "Guidami a collegare {app} per l'account {acc} (profilo {sp}). Spiegami i passi uno alla volta con i link giusti. Il valore dovrò incollarlo io nel campo sicuro della pagina Fonti: non chiedermelo e non scriverlo mai in chat.",
    connAll: "Collega tutto",
    connAllMsg: "Guidami a collegare tutti questi account in un colpo solo: {list}. Raggruppa i passi per tipo (una sola spiegazione per tutte le password per le app di Gmail, una per gli indirizzi iCal, ecc.) con i link giusti, così preparo tutto insieme. Incollerò i valori io nei campi sicuri della pagina Fonti, che si sono aperti tutti insieme: non chiedermeli e non scriverli mai in chat.",
    setupReady: "Pagina di configurazione pronta.",
    setupOpen: "Apri nel browser",
    setupCopy: "Copia indirizzo",
    setupCopied: "Copiato",
    unitItem: "voci",
    unitMail: "mail",
    unitEvent: "eventi",
    unitFile: "file",
    apiOff: "API non abilitata in Google Cloud: abilitala ↗",
    unitMsg: "messaggi",
    toastTitle: "Il brief è pronto",
    toastOpen: "Apri il brief",
    toastClose: "Chiudi",
    toastMore: "altre novità",
    toastUpdates: "novità",
    toastTodo: "da fare",
    toastReminders: "promemoria",
    toastLater: "Più tardi",
    connectMsg: (e) => "Collega {n} ad Alba: guidami passo passo.".replace("{n}", e)
  },
  en: {
    today: "Today",
    connections: "Sources",
    emptyTitle: (e) => `No brief yet for ${e || "this space"}`,
    emptyBody: 'It runs on its own at 8:00 on weekdays. To get it now press Cmd+K and pick "Alba · Run now". When it is ready it shows up here, not in chat.',
    loading: "Loading…",
    emptyTab: "empty",
    moreIcons: "More icons",
    iconSearch: "Search an icon…",
    close: "Close",
    focusTitle: "Focus",
    focusNone: "Add an account to this profile to write what Alba should look for.",
    focusReset: "Reset",
    aboutTitle: "About you",
    aboutHint: "A line on who you are and what you do: helps Alba judge what really matters to you, in the brief, the LinkedIn suggestions and the Slack recaps.",
    aboutPh: "E.g. I run a small design studio, I deal with clients and suppliers, and I organize a book club in the evenings.",
    showUnused: (e) => `+ ${e} unused connections`,
    hideUnused: "Hide unused",
    folderPh: "/path/to/the/folder",
    heroPre: "Dawn of",
    secPush: "Push your work forward",
    secTodos: "Top to-dos",
    secUpdates: "New updates",
    go: "On it",
    footMade: "Made for you by Alba using",
    footApps: "your apps",
    unread: "Not read",
    done: "Done",
    freqTitle: "When to read {app}",
    freqEvery: "Every brief",
    freqWeekly: "Only on chosen days",
    freqOff: "Never",
    freqHint: "On the other days the source is left out of the brief.",
    avStatus: "Status",
    schedTitle: "When the brief runs",
    schedHint: "It starts from this time on the chosen days. If the computer is off, it starts as soon as you turn it on.",
    schedTime: "Time",
    regen: "Refresh brief",
    regenOn: "Working…",
    regenErr: "Failed: retry",
    late: "overdue",
    ageDays: (e) => e === 1 ? "since yesterday" : `for ${e} days`,
    parked: "To revisit",
    completed: (e) => `Completed (${e})`,
    dismiss: "No longer needed",
    archiveTask: "Archive",
    archiveAll: "Archive all",
    reopen: "Reopen",
    viaSource: "resolved at the source",
    noTasks: "Nothing pending.",
    chooseIcon: "Choose icon",
    renameSpace: "Rename",
    manageSpaces: "Manage spaces",
    pickSpaceHint: "Select a space in the bar below to change its icon",
    chooseColor: "Choose color",
    openIn: (e) => `Open in ${e}`,
    dragHint: "Drag the profile icons in the bar below to reorder them.",
    remToChat: "That one is for the full chat: opening it.",
    cluck: "Cluck!",
    teasers: ["Cluck… did something just come to mind?", "Did something just come to mind that you should not forget?", "Hey… got a minute?", "I have a good memory, you know.", "Go on, the brief is all set.", "Anything tomorrow-you will need to remember?"],
    teaseLate: (e) => e === 1 ? "There is one thing that has been waiting for a few days…" : `There are ${e} things that have been waiting for a few days…`,
    teasePending: (e) => e === 1 ? "I still have one thing to remind you of, but I will not say which." : `I still have ${e} things to remind you of, but I will not say which.`,
    teaseFresh: "I left you a thought in today's brief.",
    chatPlaceholder: "Write to Alba…",
    chatUnavailable: "I cannot open the chat here. Crew may ask you to allow Alba to use chat.",
    chatBack: "Reminders",
    chatOpenCrew: "Open in Crew",
    goLines: ["Let's", "do it →"],
    chatAbout: "Start a chat about this",
    chatHint: "Write like you speak, even “in 3 days I need to call the dentist”. If something is unclear, I will ask you.",
    remAsk: "When should I remind you?",
    remAskPh: "e.g. tomorrow, in 3 days, Monday",
    remHint: "Write it like you speak: “in 3 days I need to call the dentist”.",
    remTalk: "Talk to Alba",
    remTitle: "Alba reminds you",
    remHello: "What should I remind you of?",
    remPlaceholder: "Remind me that in 3 days I need to…",
    remNext: "In the next brief",
    remPick: "A specific day",
    remSaved: (e) => `Done: I will remind you ${e}.`,
    remNextLabel: "in tomorrow's brief",
    remOnDay: (e) => `in the brief of ${e}`,
    remPending: "I will remind you",
    remDelete: "Remove",
    remSince: (e) => `asked on ${e}`,
    ghOrgTitle: "GitHub organizations",
    ghOrgExclude: "All except these",
    ghOrgInclude: "Only these",
    ghOrgPh: "e.g. org1, org2",
    ghOrgHint: "Filter this account's notifications by organization. Leave empty to not filter.",
    liCoTitle: "Company page",
    liCoPh: "e.g. acme",
    liCoHint: "Write just the page's name, not the full URL: if the page is linkedin.com/company/acme/, write just acme.",
    liCoProfile: "Personal profile only",
    liCoBoth: "Profile and company page",
    liCoOnly: "Company page only",
    folderName: "Local folder",
    defaultSpaces: ["Work", "Personal"],
    voteUp: "More like this",
    voteDown: "Less like this",
    goDone: "Started",
    patTitle: "Files to read",
    patInclude: "Only these (e.g. *.md, notes/*)",
    patExclude: "Never these (e.g. *.log, archive/*)",
    patHint: "Patterns separated by commas. Leave both empty to read everything.",
    webTitle: "What to watch",
    webFree: "Free search, from my profile and focus",
    webSites: "Only these sites",
    webSitesPh: "e.g. example.com, another.org",
    webBlockPh: "Never from: sites or words, e.g. example.com, gossip",
    webHint: "Free search looks for news on what you wrote in your profile and in this app's focus. With a list, only those sites are read.",
    webPh: "Name this watch, e.g. Industry news",
    snailLines: ["Hi Alba, all good up here?", "Just passing through, everything calm?", "Lovely day for a stroll, isn't it?", "I came a long way to get here, you know.", "The lawn around the corner is quite crowded today."],
    snailReplies: ["Cluck, all good here!", "Yes, a quiet day so far.", "Same here, just stretching my legs.", "Well, you're slower than me but you always make it!", "Quiet here, come by whenever you like."],
    profile: "Profile",
    deleteSpace: "Delete profile",
    bannerSub: "What you need to know today, on one page",
    bannerDays: "Mon–Fri",
    bannerAccounts: "accounts",
    bannerApps: "apps",
    bannerSpaces: "spaces",
    connTitle: "Sources",
    connSub: (e) => `${e} accounts connected. Pick a space, then add accounts: they land there. Credentials are not entered here: sign in through the Crew integration or the browser.`,
    all: "All",
    newSpace: "+ New space",
    delSpace: "Delete this space (it is empty)",
    addTo: (e) => `Add to ${e}…`,
    createFirst: "Create a space first",
    pause: "Pause",
    resume: "Resume",
    remove: "Remove",
    add: "Add",
    integration: "integration",
    page: "open page",
    readFail: "Could not read the saved connections.",
    saveFail: "Saving failed.",
    chatFail: "Could not open the chat from here.",
    staleSources: "Some sources could not be refreshed in time: the brief may not be up to date.",
    healthFailed: "Today's sign-in check failed, after several tries.",
    icalNote: "iCal calendar: recurring events are not expanded, only their first occurrence shows.",
    apps: { web: "News from the web on your topics", gmail: "Inbox, unread and starred", calendar: "Today's meetings and commitments", drive: "Recently modified files", slack: "Mentions, DMs and chosen channels", discord: "Read from the open page, no bot", jira: "Issues assigned to you", confluence: "Pages you watch", folder: "Searches for what you write in focus", claudecode: "Pick up where you left off", kiro: "Pick up where you left off", googlechat: "Direct messages and tags", linkedin: "Stats and invitations", notion: "Pages and updates", linear: "Assigned issues", trello: "Cards assigned to you and due dates", outlook: "Outlook mail, unread and meetings", teams: "Teams chats and channels, mentions", telegram: "Messages and chosen chats (read-only)", youtrack: "Assigned and due issues", github: "Notifications and pull requests" },
    connect: "Connect",
    chatReset: "New conversation",
    chatResetOld: "I started a new conversation. The old one stays in the Crew chat list, but I will not reopen it.",
    lnkUrl: "Address (https://name.youtrack.cloud)",
    lnkToken: "Permanent token",
    lnkGo: "Connect",
    lnkOk: "Connected · {n} issues",
    lnkNo: "Not connected",
    lnkOff: "Disconnect",
    lnkSafe: "The token goes into the operating system's secret store (Keychain, Credential Manager or Secret Service): it is not written to Alba's files and the agent never sees it.",
    lnkSync: "Refresh now",
    lnkRO: "Read-only",
    lnkWeak: "No system secret store found: the token is kept in a private file in your home folder (less safe). On Linux install libsecret-tools.",
    gId: "Google client ID (…apps.googleusercontent.com)",
    gSecret: "Google client secret",
    gSign: "Sign in with Google",
    gWait: "Waiting for sign-in in the Google tab…",
    gHow: "Once only: in Google Cloud Console enable the Gmail API and create an OAuth client ID of type “Desktop app”, then paste the ID and secret here. Alba only asks to read your mail.",
    bLogin: "Sign in with the browser",
    bMsg: "Open the {app} page in the Crew browser for the account {acc} (profile {sp}), wait for me to sign in (I take over control) and tell me when you see the main view (for example the inbox or the calendar). Do not click anything that changes something and do not read anything yet. [alba-login:{key}]",
    stOk: "Verified {t}",
    stOld: "To verify ({t})",
    stSignin: "Signed out: sign in again",
    stErr: "Check failed",
    stNever: "Never verified",
    stCheck: "Check now",
    stCheckMsg: "Check now the sign-in of {app} for the account {acc} (profile {sp}) following the alba-health skill. [alba-health:{key}:{id}]",
    stBusy: "Checking…",
    loginHint: "If the secure sign-in sheet does not show up below, open it in Crew.",
    loginOpen: "Open the sign-in sheet",
    secNo: "Credential not entered yet",
    secYes: "Credential present: press Verify",
    secVerify: "Verify",
    secCopy: "Copy command",
    secCopied: "Copied",
    secSafe: "Once only, on your computer. The password never goes through Alba or the agent: you type it at the Terminal's hidden prompt and it lands in the system secret store.",
    secGmail: "1) Turn on 2-step verification on your Google account. 2) Create an app password (name: Alba). 3) Copy the command, paste it in the Terminal and type the password. 4) Come back here and press Verify.",
    secCal: "1) In Google Calendar open the calendar settings > Integrate calendar > Secret address in iCal format and copy it. 2) Copy the command, paste it in the Terminal and paste the address. 3) Come back here and press Verify.",
    secLinkApp: "App passwords",
    secLinkCal: "Calendar settings",
    secPhGmail: "Paste the app password here",
    secPhCal: "Paste the secret iCal address here",
    secSave: "Save and verify",
    secAsk: "Ask Alba",
    secGuide: "I will guide you through the steps. Paste the value only in the field below, never in chat: it goes into the system secret store and the agent never sees it.",
    secAskMsg: "Guide me to connect {app} for the account {acc} (profile {sp}). Explain the steps one at a time with the right links. I will paste the value myself into the secure field in the Sources page: do not ask me for it and never write it in chat.",
    connAll: "Connect all",
    connAllMsg: "Guide me to connect all these accounts in one go: {list}. Group the steps by type (one explanation for all Gmail app passwords, one for the iCal addresses, etc.) with the right links so I can prepare everything together. I will paste the values myself into the secure fields in the Sources page, which are all open at once: do not ask me for them and never write them in chat.",
    setupReady: "Setup page ready.",
    setupOpen: "Open in browser",
    setupCopy: "Copy address",
    setupCopied: "Copied",
    unitItem: "items",
    unitMail: "emails",
    unitEvent: "events",
    unitFile: "files",
    apiOff: "API not enabled in Google Cloud: enable it ↗",
    unitMsg: "messages",
    toastTitle: "Your brief is ready",
    toastOpen: "Open the brief",
    toastClose: "Close",
    toastMore: "more updates",
    toastUpdates: "updates",
    toastTodo: "to do",
    toastReminders: "reminders",
    toastLater: "Later",
    connectMsg: (e) => "Connect {n} to Alba: guide me step by step.".replace("{n}", e)
  },
  es: {
    today: "Hoy",
    connections: "Fuentes",
    emptyTitle: (e) => `Aún no hay resumen para ${e || "este espacio"}`,
    emptyBody: 'Se genera solo a las 8:00 los días laborables. Para tenerlo ya pulsa Cmd+K y elige "Alba · Run now". Cuando esté listo aparece aquí, no en el chat.',
    loading: "Cargando…",
    emptyTab: "vacío",
    moreIcons: "Más iconos",
    iconSearch: "Buscar un icono…",
    close: "Cerrar",
    focusTitle: "Foco",
    focusNone: "Añade una cuenta a este perfil para escribir qué debe buscar Alba.",
    focusReset: "Restablecer",
    aboutTitle: "Sobre ti",
    aboutHint: "Una línea sobre quién eres y a qué te dedicas: ayuda a Alba a juzgar qué te importa de verdad, en el resumen, las sugerencias de LinkedIn y los resúmenes de Slack.",
    aboutPh: "Ej. Dirijo un pequeño estudio de diseño, trato con clientes y proveedores y por las tardes organizo un club de lectura.",
    showUnused: (e) => `+ ${e} conexiones sin usar`,
    hideUnused: "Ocultar las no usadas",
    folderPh: "/ruta/de/la/carpeta",
    heroPre: "El amanecer del",
    secPush: "Impulsa tu trabajo",
    secTodos: "Tareas principales",
    secUpdates: "Novedades",
    go: "Vamos",
    footMade: "Preparado para ti por Alba con",
    footApps: "tus apps",
    unread: "Sin leer",
    done: "Hecho",
    freqTitle: "Cuándo leer {app}",
    freqEvery: "Cada brief",
    freqWeekly: "Solo los días elegidos",
    freqOff: "Nunca",
    freqHint: "Los demás días la fuente queda fuera del brief.",
    avStatus: "Estado",
    schedTitle: "Cuándo sale el brief",
    schedHint: "Empieza a esta hora en los días elegidos. Si el equipo está apagado, empieza en cuanto lo enciendas.",
    schedTime: "Hora",
    regen: "Actualizar brief",
    regenOn: "En curso…",
    regenErr: "Falló: reintentar",
    late: "atrasada",
    ageDays: (e) => e === 1 ? "desde ayer" : `desde hace ${e} días`,
    parked: "Por revisar",
    completed: (e) => `Completadas (${e})`,
    dismiss: "Ya no hace falta",
    archiveTask: "Archivar",
    archiveAll: "Archivar todas",
    reopen: "Reabrir",
    viaSource: "resuelta en la fuente",
    noTasks: "Nada pendiente.",
    chooseIcon: "Elegir icono",
    renameSpace: "Renombrar",
    manageSpaces: "Gestionar espacios",
    pickSpaceHint: "Selecciona un espacio en la barra de abajo para cambiar su icono",
    chooseColor: "Elegir color",
    openIn: (e) => `Abrir en ${e}`,
    dragHint: "Arrastra los iconos de perfil en la barra de abajo para reordenarlos.",
    remToChat: "Eso es para el chat completo: te lo abro.",
    cluck: "¡Coc, coc!",
    teasers: ["Coc, coc… ¿se te ha ocurrido algo?", "¿Se te ha ocurrido algo que no quieras olvidar?", "Eh… ¿tienes un momento?", "Tengo buena memoria, ¿sabes?", "Dime, el resumen ya está listo.", "¿Algo que mañana necesitarás recordar?"],
    teaseLate: (e) => e === 1 ? "Hay una cosa que lleva unos días esperando…" : `Hay ${e} cosas que llevan unos días esperando…`,
    teasePending: (e) => e === 1 ? "Aún tengo una cosa que recordarte, pero no te digo cuál." : `Aún tengo ${e} cosas que recordarte, pero no te digo cuáles.`,
    teaseFresh: "Te he dejado un pensamiento en el resumen de hoy.",
    chatPlaceholder: "Escribe a Alba…",
    chatUnavailable: "No puedo abrir el chat aquí. Crew puede pedirte que autorices a Alba a usar el chat.",
    chatBack: "Recordatorios",
    chatOpenCrew: "Abrir en Crew",
    goLines: ["Voy", "yo →"],
    chatAbout: "Iniciar un chat sobre esto",
    chatHint: "Escribe como hablas, incluso “en 3 días tengo que llamar al dentista”. Si algo no está claro, te lo pregunto yo.",
    remAsk: "¿Cuándo te lo recuerdo?",
    remAskPh: "p. ej. mañana, en 3 días, el lunes",
    remHint: "Escribe como hablas: “en 3 días tengo que llamar al dentista”.",
    remTalk: "Habla con Alba",
    remTitle: "Alba te recuerda",
    remHello: "¿Qué quieres que te recuerde?",
    remPlaceholder: "Recuérdame que en 3 días tengo que…",
    remNext: "En el próximo resumen",
    remPick: "Un día concreto",
    remSaved: (e) => `Hecho: te lo recordaré ${e}.`,
    remNextLabel: "en el resumen de mañana",
    remOnDay: (e) => `en el resumen del ${e}`,
    remPending: "Te lo recordaré",
    remDelete: "Quitar",
    remSince: (e) => `pedido el ${e}`,
    ghOrgTitle: "Organizaciones de GitHub",
    ghOrgExclude: "Todas menos estas",
    ghOrgInclude: "Solo estas",
    ghOrgPh: "ej. org1, org2",
    ghOrgHint: "Filtra las notificaciones de esta cuenta por organización. Déjalo vacío para no filtrar.",
    liCoTitle: "Página de empresa",
    liCoPh: "ej. acme",
    liCoHint: "Escribe solo el nombre de la página, no la URL completa: si la página es linkedin.com/company/acme/, escribe solo acme.",
    liCoProfile: "Solo el perfil personal",
    liCoBoth: "Perfil y página de empresa",
    liCoOnly: "Solo la página de empresa",
    folderName: "Carpeta local",
    defaultSpaces: ["Trabajo", "Personal"],
    voteUp: "Más como esto",
    voteDown: "Menos como esto",
    goDone: "Iniciado",
    patTitle: "Archivos que leer",
    patInclude: "Solo estos (ej. *.md, notas/*)",
    patExclude: "Nunca estos (ej. *.log, archivo/*)",
    patHint: "Patrones separados por comas. Deja ambos vacíos para leerlo todo.",
    webTitle: "Qué seguir",
    webFree: "Búsqueda libre, según mi perfil y el foco",
    webSites: "Solo estos sitios",
    webSitesPh: "ej. example.com, another.org",
    webBlockPh: "Nunca de: sitios o palabras, ej. example.com, cotilleos",
    webHint: "La búsqueda libre busca noticias sobre lo que escribiste en tu perfil y en el foco de esta app. Con una lista, solo se leen esos sitios.",
    webPh: "Ponle un nombre, ej. Noticias del sector",
    snailLines: ["Hola Alba, ¿todo bien por aquí?", "Solo pasaba por aquí, ¿todo tranquilo?", "Qué buen día para pasear, ¿no?", "Hice un largo viaje para llegar hasta aquí, ¿sabes?", "El césped de la esquina está bastante concurrido hoy."],
    snailReplies: ["¡Coc coc, todo bien por aquí!", "Sí, un día tranquilo hasta ahora.", "Igual que yo, estirando las patas.", "Bueno, eres más lenta que yo pero siempre llegas.", "Aquí tranquilo, ven cuando quieras."],
    profile: "Perfil",
    deleteSpace: "Eliminar perfil",
    bannerSub: "Lo que necesitas saber hoy, en una página",
    bannerDays: "Lun–Vie",
    bannerAccounts: "cuentas",
    bannerApps: "apps",
    bannerSpaces: "espacios",
    connTitle: "Fuentes",
    connSub: (e) => `${e} cuentas conectadas. Elige un espacio y añade cuentas: se guardan ahí. Las credenciales no se escriben aquí: se accede desde la integración de Crew o el navegador.`,
    all: "Todos",
    newSpace: "+ Nuevo espacio",
    delSpace: "Eliminar este espacio (está vacío)",
    addTo: (e) => `Añadir a ${e}…`,
    createFirst: "Crea primero un espacio",
    pause: "Pausar",
    resume: "Reanudar",
    remove: "Quitar",
    add: "Añadir",
    integration: "integración",
    page: "página abierta",
    readFail: "No puedo leer las conexiones guardadas.",
    saveFail: "No se pudo guardar.",
    chatFail: "No puedo abrir el chat desde aquí.",
    staleSources: "Algunas fuentes no se actualizaron a tiempo: el resumen puede no estar al día.",
    healthFailed: "La comprobación de accesos de hoy falló, tras varios intentos.",
    icalNote: "Calendario iCal: los eventos periódicos no se expanden, solo se ve la primera vez.",
    apps: { web: "Noticias de la web sobre tus temas", gmail: "Bandeja de entrada, no leídos y destacados", calendar: "Reuniones y compromisos de hoy", drive: "Archivos modificados recientemente", slack: "Menciones, mensajes directos y canales elegidos", discord: "Leído desde la página abierta, sin bot", jira: "Incidencias asignadas a ti", confluence: "Páginas que observas", folder: "Busca lo que escribes en el foco", claudecode: "Retoma donde lo dejaste", kiro: "Retoma donde lo dejaste", googlechat: "Mensajes directos y menciones", linkedin: "Estadísticas e invitaciones", notion: "Páginas y novedades", linear: "Incidencias asignadas", trello: "Tarjetas asignadas y vencimientos", outlook: "Correo de Outlook, no leídos y reuniones", teams: "Chats y canales de Teams, menciones", telegram: "Mensajes y chats elegidos (solo lectura)", youtrack: "Incidencias asignadas y por vencer", github: "Notificaciones y pull requests" },
    connect: "Conectar",
    chatReset: "Nueva conversación",
    chatResetOld: "He abierto una conversación nueva. La anterior sigue en la lista de chats de Crew, pero no la volveré a abrir.",
    lnkUrl: "Dirección (https://nombre.youtrack.cloud)",
    lnkToken: "Token permanente",
    lnkGo: "Conectar",
    lnkOk: "Conectado · {n} incidencias",
    lnkNo: "Sin conectar",
    lnkOff: "Desconectar",
    lnkSafe: "El token va al almacén de secretos del sistema (Llavero, Administrador de credenciales o Secret Service): no se escribe en los archivos de Alba y el agente nunca lo ve.",
    lnkSync: "Actualizar ahora",
    lnkRO: "Solo lectura",
    lnkWeak: "No se encontró almacén de secretos: el token queda en un archivo privado en tu carpeta de usuario (menos seguro). En Linux instala libsecret-tools.",
    gId: "ID de cliente de Google (…apps.googleusercontent.com)",
    gSecret: "Secreto de cliente de Google",
    gSign: "Iniciar sesión con Google",
    gWait: "Esperando el inicio de sesión en la pestaña de Google…",
    gHow: "Solo una vez: en Google Cloud Console activa la Gmail API y crea un ID de cliente OAuth de tipo «App de escritorio»; pega aquí el ID y el secreto. Alba solo pide leer el correo.",
    bLogin: "Iniciar sesión con el navegador",
    bMsg: "Abre la página de {app} en el navegador de Crew para la cuenta {acc} (perfil {sp}), espera a que inicie sesión (yo tomo el control) y avísame cuando veas la vista principal (por ejemplo la bandeja de entrada o el calendario). No hagas clic en nada que modifique algo y no leas nada todavía. [alba-login:{key}]",
    stOk: "Verificado {t}",
    stOld: "Por verificar ({t})",
    stSignin: "Sesión caducada: inicia sesión",
    stErr: "Error en la comprobación",
    stNever: "Nunca verificado",
    stCheck: "Comprobar ahora",
    stCheckMsg: "Comprueba ahora el acceso de {app} para la cuenta {acc} (perfil {sp}) siguiendo la skill alba-health. [alba-health:{key}:{id}]",
    stBusy: "Comprobando…",
    loginHint: "Si la hoja de inicio de sesión segura no aparece abajo, ábrela en Crew.",
    loginOpen: "Abrir la hoja de inicio de sesión",
    secNo: "Credencial aún no introducida",
    secYes: "Credencial presente: pulsa Verificar",
    secVerify: "Verificar",
    secCopy: "Copiar comando",
    secCopied: "Copiado",
    secSafe: "Solo una vez, en tu ordenador. La contraseña no pasa por Alba ni por el agente: la escribes en el prompt oculto del Terminal y va al almacén de secretos del sistema.",
    secGmail: "1) Activa la verificación en dos pasos en tu cuenta de Google. 2) Crea una contraseña de aplicación (nombre: Alba). 3) Copia el comando, pégalo en el Terminal y escribe la contraseña. 4) Vuelve aquí y pulsa Verificar.",
    secCal: "1) En Google Calendar abre la configuración del calendario > Integrar el calendario > Dirección secreta en formato iCal y cópiala. 2) Copia el comando, pégalo en el Terminal y pega la dirección. 3) Vuelve aquí y pulsa Verificar.",
    secLinkApp: "Contraseñas de aplicación",
    secLinkCal: "Configuración del calendario",
    secPhGmail: "Pega aquí la contraseña de aplicación",
    secPhCal: "Pega aquí la dirección secreta iCal",
    secSave: "Guardar y verificar",
    secAsk: "Preguntar a Alba",
    secGuide: "Te guío paso a paso. Pega el valor solo en el campo de abajo, nunca en el chat: va al almacén de secretos del sistema y el agente no lo ve.",
    secAskMsg: "Guíame para conectar {app} para la cuenta {acc} (perfil {sp}). Explícame los pasos uno a uno con los enlaces correctos. Pegaré yo el valor en el campo seguro de la página Fuentes: no me lo pidas ni lo escribas nunca en el chat.",
    connAll: "Conectar todo",
    connAllMsg: "Guíame para conectar todas estas cuentas de una vez: {list}. Agrupa los pasos por tipo (una explicación para todas las contraseñas de aplicación de Gmail, otra para las direcciones iCal, etc.) con los enlaces correctos para prepararlo todo junto. Pegaré yo los valores en los campos seguros de la página Fuentes, que se han abierto todos a la vez: no me los pidas ni los escribas nunca en el chat.",
    setupReady: "Página de configuración lista.",
    setupOpen: "Abrir en el navegador",
    setupCopy: "Copiar dirección",
    setupCopied: "Copiado",
    unitItem: "elementos",
    unitMail: "correos",
    unitEvent: "eventos",
    unitFile: "archivos",
    apiOff: "API no habilitada en Google Cloud: habilítala ↗",
    unitMsg: "mensajes",
    toastTitle: "Tu resumen está listo",
    toastOpen: "Abrir el resumen",
    toastClose: "Cerrar",
    toastMore: "novedades más",
    toastUpdates: "novedades",
    toastTodo: "por hacer",
    toastReminders: "recordatorios",
    toastLater: "Más tarde",
    connectMsg: (e) => "Conecta {n} con Alba: guíame paso a paso.".replace("{n}", e)
  },
  fr: {
    today: "Aujourd'hui",
    connections: "Sources",
    emptyTitle: (e) => `Pas encore de résumé pour ${e || "cet espace"}`,
    emptyBody: 'Il se lance tout seul à 8 h les jours ouvrés. Pour l’avoir tout de suite, ouvrez Cmd+K et choisissez "Alba · Run now". Quand il est prêt, il apparaît ici, pas dans le chat.',
    loading: "Chargement…",
    emptyTab: "vide",
    moreIcons: "Plus d’icônes",
    iconSearch: "Rechercher une icône…",
    close: "Fermer",
    focusTitle: "Focus",
    focusNone: "Ajoutez un compte à ce profil pour écrire ce qu’Alba doit chercher.",
    focusReset: "Réinitialiser",
    aboutTitle: "À propos de toi",
    aboutHint: "Une ligne sur qui tu es et ce que tu fais : aide Alba à juger ce qui compte vraiment pour toi, dans le brief, les suggestions LinkedIn et les récapitulatifs Slack.",
    aboutPh: "Ex. Je dirige un petit studio de design, je gère clients et fournisseurs, et le soir j'anime un club de lecture.",
    showUnused: (e) => `+ ${e} connexions inutilisées`,
    hideUnused: "Masquer les inutilisées",
    folderPh: "/chemin/du/dossier",
    heroPre: "L'aube du",
    secPush: "Faites avancer votre travail",
    secTodos: "À faire",
    secUpdates: "Nouveautés",
    go: "On y va",
    footMade: "Préparé pour vous par Alba avec",
    footApps: "vos applis",
    unread: "Non lus",
    done: "Fait",
    freqTitle: "Quand lire {app}",
    freqEvery: "À chaque brief",
    freqWeekly: "Seulement les jours choisis",
    freqOff: "Jamais",
    freqHint: "Les autres jours la source reste hors du brief.",
    avStatus: "État",
    schedTitle: "Quand part le brief",
    schedHint: "Il démarre à cette heure les jours choisis. Si l’ordinateur est éteint, il démarre dès l’allumage.",
    schedTime: "Heure",
    regen: "Actualiser le brief",
    regenOn: "En cours…",
    regenErr: "Échec : réessayer",
    late: "en retard",
    ageDays: (e) => e === 1 ? "depuis hier" : `depuis ${e} jours`,
    parked: "À revoir",
    completed: (e) => `Terminées (${e})`,
    dismiss: "Plus nécessaire",
    archiveTask: "Archiver",
    archiveAll: "Tout archiver",
    reopen: "Rouvrir",
    viaSource: "résolue à la source",
    noTasks: "Rien en attente.",
    chooseIcon: "Choisir l'icône",
    renameSpace: "Renommer",
    manageSpaces: "Gérer les espaces",
    pickSpaceHint: "Sélectionnez un espace dans la barre du bas pour changer son icône",
    chooseColor: "Choisir la couleur",
    openIn: (e) => `Ouvrir dans ${e}`,
    dragHint: "Faites glisser les icônes de profil dans la barre du bas pour les réordonner.",
    remToChat: "Ça, c’est pour le chat complet : je l’ouvre.",
    cluck: "Cot cot !",
    teasers: ["Cot cot… quelque chose vous est venu à l’esprit ?", "Quelque chose à ne pas oublier vous est venu à l’esprit ?", "Dites… vous avez une minute ?", "J’ai une bonne mémoire, vous savez.", "Dites-moi, le résumé est prêt.", "Quelque chose dont vous aurez besoin demain ?"],
    teaseLate: (e) => e === 1 ? "Une chose attend depuis quelques jours…" : `${e} choses attendent depuis quelques jours…`,
    teasePending: (e) => e === 1 ? "J’ai encore une chose à vous rappeler, mais je ne dis pas laquelle." : `J’ai encore ${e} choses à vous rappeler, mais je ne dis pas lesquelles.`,
    teaseFresh: "Je vous ai laissé une pensée dans le résumé d’aujourd’hui.",
    chatPlaceholder: "Écrire à Alba…",
    chatUnavailable: "Je ne peux pas ouvrir le chat ici. Crew peut vous demander d’autoriser Alba à utiliser le chat.",
    chatBack: "Rappels",
    chatOpenCrew: "Ouvrir dans Crew",
    goLines: ["J’y", "vais →"],
    chatAbout: "Démarrer un chat à ce sujet",
    chatHint: "Écrivez comme vous parlez, même « dans 3 jours je dois appeler le dentiste ». Si quelque chose n’est pas clair, je vous le demande.",
    remAsk: "Quand dois-je vous le rappeler ?",
    remAskPh: "ex. demain, dans 3 jours, lundi",
    remHint: "Écrivez comme vous parlez : « dans 3 jours je dois appeler le dentiste ».",
    remTalk: "Parler à Alba",
    remTitle: "Alba vous rappelle",
    remHello: "Que dois-je vous rappeler ?",
    remPlaceholder: "Rappelle-moi que dans 3 jours je dois…",
    remNext: "Dans le prochain résumé",
    remPick: "Un jour précis",
    remSaved: (e) => `C’est noté : je vous le rappellerai ${e}.`,
    remNextLabel: "dans le résumé de demain",
    remOnDay: (e) => `dans le résumé du ${e}`,
    remPending: "Je vous le rappellerai",
    remDelete: "Retirer",
    remSince: (e) => `demandé le ${e}`,
    ghOrgTitle: "Organisations GitHub",
    ghOrgExclude: "Toutes sauf celles-ci",
    ghOrgInclude: "Seulement celles-ci",
    ghOrgPh: "ex. org1, org2",
    ghOrgHint: "Filtre les notifications de ce compte par organisation. Laissez vide pour ne pas filtrer.",
    liCoTitle: "Page entreprise",
    liCoPh: "ex. acme",
    liCoHint: "Écrivez juste le nom de la page, pas l'URL complète : si la page est linkedin.com/company/acme/, écrivez juste acme.",
    liCoProfile: "Uniquement le profil personnel",
    liCoBoth: "Profil et page entreprise",
    liCoOnly: "Uniquement la page entreprise",
    folderName: "Dossier local",
    defaultSpaces: ["Travail", "Personnel"],
    voteUp: "Plus comme ça",
    voteDown: "Moins comme ça",
    goDone: "Lancé",
    patTitle: "Fichiers à lire",
    patInclude: "Seulement ceux-ci (ex. *.md, notes/*)",
    patExclude: "Jamais ceux-ci (ex. *.log, archive/*)",
    patHint: "Motifs séparés par des virgules. Laissez les deux vides pour tout lire.",
    webTitle: "Quoi suivre",
    webFree: "Recherche libre, selon mon profil et le focus",
    webSites: "Seulement ces sites",
    webSitesPh: "ex. example.com, another.org",
    webBlockPh: "Jamais de : sites ou mots, ex. example.com, potins",
    webHint: "La recherche libre cherche des nouvelles sur ce que vous avez écrit dans votre profil et dans le focus de cette app. Avec une liste, seuls ces sites sont lus.",
    webPh: "Donnez un nom, ex. Actualités du secteur",
    snailLines: ["Salut Alba, tout va bien par ici ?", "Je passais par là, tout est calme ?", "Belle journée pour une balade, non ?", "J'ai fait un long voyage pour arriver jusqu'ici, tu sais.", "La pelouse au coin de la rue est bien animée aujourd'hui."],
    snailReplies: ["Cot cot, tout va bien ici !", "Oui, une journée calme jusqu'ici.", "Pareil pour moi, je me dégourdis les pattes.", "Eh bien, tu es plus lente que moi mais tu arrives toujours !", "Calme ici, passe quand tu veux."],
    profile: "Profil",
    deleteSpace: "Supprimer le profil",
    bannerSub: "Ce qu’il faut savoir aujourd’hui, sur une page",
    bannerDays: "Lun–Ven",
    bannerAccounts: "comptes",
    bannerApps: "applis",
    bannerSpaces: "espaces",
    connTitle: "Sources",
    connSub: (e) => `${e} comptes connectés. Choisissez un espace, puis ajoutez des comptes : ils y sont rangés. Les identifiants ne se saisissent pas ici : connectez-vous via l’intégration Crew ou le navigateur.`,
    all: "Tous",
    newSpace: "+ Nouvel espace",
    delSpace: "Supprimer cet espace (il est vide)",
    addTo: (e) => `Ajouter à ${e}…`,
    createFirst: "Créez d'abord un espace",
    pause: "Mettre en pause",
    resume: "Reprendre",
    remove: "Retirer",
    add: "Ajouter",
    integration: "intégration",
    page: "page ouverte",
    readFail: "Impossible de lire les connexions enregistrées.",
    saveFail: "Échec de l'enregistrement.",
    chatFail: "Impossible d'ouvrir le chat d'ici.",
    staleSources: "Certaines sources n'ont pas pu être actualisées à temps : le brief n'est peut-être pas à jour.",
    healthFailed: "La vérification des connexions a échoué aujourd'hui, après plusieurs essais.",
    icalNote: "Agenda iCal : les événements récurrents ne sont pas développés, seule la première occurrence apparaît.",
    apps: { web: "Actualités du web sur vos sujets", gmail: "Boîte de réception, non lus et suivis", calendar: "Réunions et engagements d'aujourd'hui", drive: "Fichiers modifiés récemment", slack: "Mentions, messages privés et canaux choisis", discord: "Lu depuis la page ouverte, sans bot", jira: "Tickets qui te sont assignés", confluence: "Pages que tu observes", folder: "Cherche ce que tu écris dans le focus", claudecode: "Reprends où tu en étais", kiro: "Reprends où tu en étais", googlechat: "Messages directs et mentions", linkedin: "Statistiques et invitations", notion: "Pages et mises à jour", linear: "Tickets assignés", trello: "Cartes assignées et échéances", outlook: "Courrier Outlook, non lus et réunions", teams: "Discussions et canaux Teams, mentions", telegram: "Messages et discussions choisies (lecture seule)", youtrack: "Tickets assignés et à échéance", github: "Notifications et pull requests" },
    connect: "Connecter",
    chatReset: "Nouvelle conversation",
    chatResetOld: "J’ai ouvert une nouvelle conversation. L’ancienne reste dans la liste des chats de Crew, mais je ne la rouvrirai plus.",
    lnkUrl: "Adresse (https://nom.youtrack.cloud)",
    lnkToken: "Jeton permanent",
    lnkGo: "Connecter",
    lnkOk: "Connecté · {n} tickets",
    lnkNo: "Non connecté",
    lnkOff: "Déconnecter",
    lnkSafe: "Le jeton va dans le coffre de secrets du système (Trousseau, Gestionnaire d'identifiants ou Secret Service) : il n'est pas écrit dans les fichiers d'Alba et l'agent ne le voit jamais.",
    lnkSync: "Actualiser",
    lnkRO: "Lecture seule",
    lnkWeak: "Aucun coffre de secrets trouvé : le jeton reste dans un fichier privé de votre dossier utilisateur (moins sûr). Sous Linux, installez libsecret-tools.",
    gId: "ID client Google (…apps.googleusercontent.com)",
    gSecret: "Secret client Google",
    gSign: "Se connecter avec Google",
    gWait: "En attente de la connexion dans l'onglet Google…",
    gHow: "Une seule fois : dans Google Cloud Console, activez l'API Gmail et créez un ID client OAuth de type « Application de bureau », puis collez l'ID et le secret ici. Alba demande uniquement la lecture du courrier.",
    bLogin: "Se connecter avec le navigateur",
    bMsg: "Ouvre la page de {app} dans le navigateur de Crew pour le compte {acc} (profil {sp}), attends que je me connecte (je prends le contrôle) et préviens-moi quand tu vois la vue principale (par exemple la boîte de réception ou l'agenda). Ne clique sur rien qui modifie quoi que ce soit et ne lis rien pour l'instant. [alba-login:{key}]",
    stOk: "Vérifié {t}",
    stOld: "À vérifier ({t})",
    stSignin: "Session expirée : reconnectez-vous",
    stErr: "Échec du contrôle",
    stNever: "Jamais vérifié",
    stCheck: "Vérifier maintenant",
    stCheckMsg: "Vérifie maintenant la connexion de {app} pour le compte {acc} (profil {sp}) selon la skill alba-health. [alba-health:{key}:{id}]",
    stBusy: "Vérification…",
    loginHint: "Si la feuille de connexion sécurisée n'apparaît pas ci-dessous, ouvrez-la dans Crew.",
    loginOpen: "Ouvrir la feuille de connexion",
    secNo: "Identifiant pas encore saisi",
    secYes: "Identifiant présent : appuyez sur Vérifier",
    secVerify: "Vérifier",
    secCopy: "Copier la commande",
    secCopied: "Copié",
    secSafe: "Une seule fois, sur votre ordinateur. Le mot de passe ne passe ni par Alba ni par l'agent : vous le saisissez dans l'invite masquée du Terminal et il va dans le coffre de secrets du système.",
    secGmail: "1) Activez la validation en deux étapes sur votre compte Google. 2) Créez un mot de passe d'application (nom : Alba). 3) Copiez la commande, collez-la dans le Terminal et saisissez le mot de passe. 4) Revenez ici et appuyez sur Vérifier.",
    secCal: "1) Dans Google Agenda ouvrez les paramètres de l'agenda > Intégrer l'agenda > Adresse secrète au format iCal et copiez-la. 2) Copiez la commande, collez-la dans le Terminal et collez l'adresse. 3) Revenez ici et appuyez sur Vérifier.",
    secLinkApp: "Mots de passe d'application",
    secLinkCal: "Paramètres de l'agenda",
    secPhGmail: "Collez ici le mot de passe d'application",
    secPhCal: "Collez ici l'adresse secrète iCal",
    secSave: "Enregistrer et vérifier",
    secAsk: "Demander à Alba",
    secGuide: "Je vous guide pas à pas. Collez la valeur uniquement dans le champ ci-dessous, jamais dans le chat : elle va dans le coffre de secrets du système et l'agent ne la voit pas.",
    secAskMsg: "Guide-moi pour connecter {app} pour le compte {acc} (profil {sp}). Explique les étapes une par une avec les bons liens. Je collerai moi-même la valeur dans le champ sécurisé de la page Sources : ne me la demande pas et ne l'écris jamais dans le chat.",
    connAll: "Tout connecter",
    connAllMsg: "Guide-moi pour connecter tous ces comptes d'un coup : {list}. Regroupe les étapes par type (une explication pour tous les mots de passe d'application Gmail, une pour les adresses iCal, etc.) avec les bons liens afin que je prépare tout ensemble. Je collerai moi-même les valeurs dans les champs sécurisés de la page Sources, tous ouverts à la fois : ne me les demande pas et ne les écris jamais dans le chat.",
    setupReady: "Page de configuration prête.",
    setupOpen: "Ouvrir dans le navigateur",
    setupCopy: "Copier l'adresse",
    setupCopied: "Copié",
    unitItem: "éléments",
    unitMail: "e-mails",
    unitEvent: "événements",
    unitFile: "fichiers",
    apiOff: "API non activée dans Google Cloud : activez-la ↗",
    unitMsg: "messages",
    toastTitle: "Votre brief est prêt",
    toastOpen: "Ouvrir le brief",
    toastClose: "Fermer",
    toastMore: "autres nouveautés",
    toastUpdates: "nouveautés",
    toastTodo: "à faire",
    toastReminders: "rappels",
    toastLater: "Plus tard",
    connectMsg: (e) => "Connecte {n} à Alba : guide-moi pas à pas.".replace("{n}", e)
  },
  de: {
    today: "Heute",
    connections: "Quellen",
    emptyTitle: (e) => `Noch keine Übersicht für ${e || "diesen Bereich"}`,
    emptyBody: 'Sie startet werktags automatisch um 8:00 Uhr. Für sofort drücke Cmd+K und wähle "Alba · Run now". Wenn sie fertig ist, erscheint sie hier, nicht im Chat.',
    loading: "Lädt…",
    emptyTab: "leer",
    moreIcons: "Mehr Symbole",
    iconSearch: "Symbol suchen…",
    close: "Schließen",
    focusTitle: "Fokus",
    focusNone: "Füge diesem Profil ein Konto hinzu, um festzulegen, worauf Alba achten soll.",
    focusReset: "Zurücksetzen",
    aboutTitle: "Über dich",
    aboutHint: "Eine Zeile darüber, wer du bist und was du machst: hilft Alba einzuschätzen, was für dich wirklich zählt, im Briefing, bei LinkedIn-Vorschlägen und Slack-Zusammenfassungen.",
    aboutPh: "Z. B. Ich leite ein kleines Designstudio, betreue Kunden und Lieferanten und organisiere abends einen Lesekreis.",
    showUnused: (e) => `+ ${e} ungenutzte Verbindungen`,
    hideUnused: "Ungenutzte ausblenden",
    folderPh: "/pfad/zum/ordner",
    heroPre: "Morgenröte am",
    secPush: "Bring deine Arbeit voran",
    secTodos: "Wichtigste Aufgaben",
    secUpdates: "Neuigkeiten",
    go: "Los geht’s",
    footMade: "Für dich zusammengestellt von Alba mit",
    footApps: "deinen Apps",
    unread: "Nicht gelesen",
    done: "Erledigt",
    freqTitle: "Wann {app} gelesen wird",
    freqEvery: "Jeder Brief",
    freqWeekly: "Nur an gewählten Tagen",
    freqOff: "Nie",
    freqHint: "An den anderen Tagen bleibt die Quelle außen vor.",
    avStatus: "Status",
    schedTitle: "Wann der Brief startet",
    schedHint: "Er startet ab dieser Uhrzeit an den gewählten Tagen. Ist der Rechner aus, startet er beim Einschalten.",
    schedTime: "Uhrzeit",
    regen: "Brief aktualisieren",
    regenOn: "Läuft…",
    regenErr: "Fehlgeschlagen: erneut",
    late: "überfällig",
    ageDays: (e) => e === 1 ? "seit gestern" : `seit ${e} Tagen`,
    parked: "Zur Wiedervorlage",
    completed: (e) => `Erledigt (${e})`,
    dismiss: "Nicht mehr nötig",
    archiveTask: "Archivieren",
    archiveAll: "Alle archivieren",
    reopen: "Wieder öffnen",
    viaSource: "an der Quelle erledigt",
    noTasks: "Nichts offen.",
    chooseIcon: "Symbol wählen",
    renameSpace: "Umbenennen",
    manageSpaces: "Bereiche verwalten",
    pickSpaceHint: "Wähle unten in der Leiste einen Bereich, um sein Symbol zu ändern",
    chooseColor: "Farbe wählen",
    openIn: (e) => `In ${e} öffnen`,
    dragHint: "Ziehe die Profilsymbole in der Leiste unten, um sie neu anzuordnen.",
    remToChat: "Das ist etwas für den vollen Chat: ich öffne ihn.",
    cluck: "Gack!",
    teasers: ["Gack… ist dir etwas eingefallen?", "Ist dir etwas eingefallen, das du nicht vergessen willst?", "Hey… hast du kurz Zeit?", "Ich habe ein gutes Gedächtnis, weißt du.", "Sag ruhig, der Überblick ist fertig.", "Etwas, das du morgen brauchen wirst?"],
    teaseLate: (e) => e === 1 ? "Eine Sache wartet schon seit ein paar Tagen…" : `${e} Dinge warten schon seit ein paar Tagen…`,
    teasePending: (e) => e === 1 ? "Ich muss dich noch an eine Sache erinnern, aber ich verrate nicht, an welche." : `Ich muss dich noch an ${e} Dinge erinnern, aber ich verrate nicht, an welche.`,
    teaseFresh: "Ich habe dir einen Gedanken im heutigen Überblick hinterlassen.",
    chatPlaceholder: "Schreib an Alba…",
    chatUnavailable: "Ich kann den Chat hier nicht öffnen. Crew fragt eventuell, ob Alba den Chat nutzen darf.",
    chatBack: "Erinnerungen",
    chatOpenCrew: "In Crew öffnen",
    goLines: ["Ich mach’s", "→"],
    chatAbout: "Chat dazu starten",
    chatHint: "Schreib, wie du sprichst, etwa „in 3 Tagen muss ich den Zahnarzt anrufen“. Wenn mir etwas unklar ist, frage ich nach.",
    remAsk: "Wann soll ich dich erinnern?",
    remAskPh: "z. B. morgen, in 3 Tagen, Montag",
    remHint: "Schreib, wie du sprichst: „in 3 Tagen muss ich den Zahnarzt anrufen“.",
    remTalk: "Mit Alba sprechen",
    remTitle: "Alba erinnert dich",
    remHello: "Woran soll ich dich erinnern?",
    remPlaceholder: "Erinnere mich, dass ich in 3 Tagen … muss",
    remNext: "Im nächsten Überblick",
    remPick: "Ein bestimmter Tag",
    remSaved: (e) => `Erledigt: Ich erinnere dich ${e}.`,
    remNextLabel: "im Überblick von morgen",
    remOnDay: (e) => `im Überblick vom ${e}`,
    remPending: "Ich erinnere dich",
    remDelete: "Entfernen",
    remSince: (e) => `gefragt am ${e}`,
    ghOrgTitle: "GitHub-Organisationen",
    ghOrgExclude: "Alle außer diesen",
    ghOrgInclude: "Nur diese",
    ghOrgPh: "z. B. org1, org2",
    ghOrgHint: "Filtert die Benachrichtigungen dieses Kontos nach Organisation. Leer lassen, um nicht zu filtern.",
    liCoTitle: "Unternehmensseite",
    liCoPh: "z. B. acme",
    liCoHint: "Schreib nur den Namen der Seite, nicht die ganze URL: Wenn die Seite linkedin.com/company/acme/ ist, schreib nur acme.",
    liCoProfile: "Nur persönliches Profil",
    liCoBoth: "Profil und Unternehmensseite",
    liCoOnly: "Nur Unternehmensseite",
    folderName: "Lokaler Ordner",
    defaultSpaces: ["Arbeit", "Privat"],
    voteUp: "Mehr davon",
    voteDown: "Weniger davon",
    goDone: "Gestartet",
    patTitle: "Zu lesende Dateien",
    patInclude: "Nur diese (z. B. *.md, notizen/*)",
    patExclude: "Nie diese (z. B. *.log, archiv/*)",
    patHint: "Muster durch Kommas getrennt. Beide leer lassen, um alles zu lesen.",
    webTitle: "Was beobachten",
    webFree: "Freie Suche, nach meinem Profil und Fokus",
    webSites: "Nur diese Seiten",
    webSitesPh: "z. B. example.com, another.org",
    webBlockPh: "Nie von: Seiten oder Wörtern, z. B. example.com, Klatsch",
    webHint: "Die freie Suche findet Nachrichten zu dem, was du in deinem Profil und im Fokus dieser App geschrieben hast. Mit einer Liste werden nur diese Seiten gelesen.",
    webPh: "Gib einen Namen, z. B. Branchennews",
    snailLines: ["Hallo Alba, alles gut hier oben?", "Ich war gerade in der Nähe, alles ruhig?", "Schöner Tag für einen Spaziergang, oder?", "Ich bin weit gereist, um hierher zu kommen, weißt du.", "Die Wiese um die Ecke ist heute ziemlich voll."],
    snailReplies: ["Gack, hier ist alles gut!", "Ja, bisher ein ruhiger Tag.", "Ich auch, ich vertrete mir gerade die Füße.", "Na ja, du bist langsamer als ich, aber du schaffst es immer!", "Hier ist es ruhig, komm vorbei wann du willst."],
    profile: "Profil",
    deleteSpace: "Profil löschen",
    bannerSub: "Was heute wichtig ist, auf einer Seite",
    bannerDays: "Mo–Fr",
    bannerAccounts: "Konten",
    bannerApps: "Apps",
    bannerSpaces: "Bereiche",
    connTitle: "Quellen",
    connSub: (e) => `${e} Konten verbunden. Wähle einen Bereich und füge Konten hinzu: Sie landen dort. Zugangsdaten werden hier nicht eingegeben: Anmeldung über die Crew-Integration oder den Browser.`,
    all: "Alle",
    newSpace: "+ Neuer Bereich",
    delSpace: "Diesen Bereich löschen (er ist leer)",
    addTo: (e) => `Zu ${e} hinzufügen…`,
    createFirst: "Lege zuerst einen Bereich an",
    pause: "Pausieren",
    resume: "Fortsetzen",
    remove: "Entfernen",
    add: "Hinzufügen",
    integration: "Integration",
    page: "offene Seite",
    readFail: "Gespeicherte Verbindungen konnten nicht gelesen werden.",
    saveFail: "Speichern fehlgeschlagen.",
    chatFail: "Der Chat kann von hier nicht geöffnet werden.",
    staleSources: "Einige Quellen konnten nicht rechtzeitig aktualisiert werden: Der Brief ist eventuell nicht aktuell.",
    healthFailed: "Die Anmeldeprüfung ist heute nach mehreren Versuchen fehlgeschlagen.",
    icalNote: "iCal-Kalender: Wiederkehrende Termine werden nicht aufgelöst, nur das erste Vorkommen erscheint.",
    apps: { web: "Nachrichten aus dem Web zu deinen Themen", gmail: "Posteingang, Ungelesenes und Markiertes", calendar: "Heutige Termine und Verpflichtungen", drive: "Zuletzt geänderte Dateien", slack: "Erwähnungen, DMs und gewählte Kanäle", discord: "Von der offenen Seite gelesen, ohne Bot", jira: "Dir zugewiesene Issues", confluence: "Von dir beobachtete Seiten", folder: "Sucht, was du im Fokus schreibst", claudecode: "Mach dort weiter, wo du aufgehört hast", kiro: "Mach dort weiter, wo du aufgehört hast", googlechat: "Direktnachrichten und Erwähnungen", linkedin: "Statistiken und Einladungen", notion: "Seiten und Änderungen", linear: "Zugewiesene Issues", trello: "Zugewiesene Karten und Fristen", outlook: "Outlook-Mails, Ungelesenes und Termine", teams: "Teams-Chats und -Kanäle, Erwähnungen", telegram: "Nachrichten und gewählte Chats (nur lesen)", youtrack: "Zugewiesene und fällige Tickets", github: "Benachrichtigungen und Pull Requests" },
    connect: "Verbinden",
    chatReset: "Neues Gespräch",
    chatResetOld: "Ich habe ein neues Gespräch begonnen. Das alte bleibt in der Chatliste von Crew, aber ich öffne es nicht mehr.",
    lnkUrl: "Adresse (https://name.youtrack.cloud)",
    lnkToken: "Permanentes Token",
    lnkGo: "Verbinden",
    lnkOk: "Verbunden · {n} Tickets",
    lnkNo: "Nicht verbunden",
    lnkOff: "Trennen",
    lnkSafe: "Das Token landet im Geheimnisspeicher des Systems (Schlüsselbund, Anmeldeinformationsverwaltung oder Secret Service): Es steht in keiner Alba-Datei und der Agent sieht es nie.",
    lnkSync: "Jetzt aktualisieren",
    lnkRO: "Nur lesen",
    lnkWeak: "Kein System-Geheimnisspeicher gefunden: Das Token liegt in einer privaten Datei im Benutzerordner (weniger sicher). Unter Linux libsecret-tools installieren.",
    gId: "Google-Client-ID (…apps.googleusercontent.com)",
    gSecret: "Google-Client-Secret",
    gSign: "Mit Google anmelden",
    gWait: "Warte auf die Anmeldung im Google-Tab…",
    gHow: "Einmalig: In der Google Cloud Console die Gmail API aktivieren und eine OAuth-Client-ID vom Typ „Desktop-App“ erstellen, dann ID und Secret hier einfügen. Alba fragt nur Lesezugriff auf die Mails an.",
    bLogin: "Mit dem Browser anmelden",
    bMsg: "Öffne die {app}-Seite im Crew-Browser für das Konto {acc} (Profil {sp}), warte, bis ich mich anmelde (ich übernehme die Kontrolle), und sag mir Bescheid, wenn du die Hauptansicht siehst (z. B. den Posteingang oder den Kalender). Klicke nichts, was etwas ändert, und lies noch nichts. [alba-login:{key}]",
    stOk: "Geprüft {t}",
    stOld: "Zu prüfen ({t})",
    stSignin: "Abgemeldet: neu anmelden",
    stErr: "Prüfung fehlgeschlagen",
    stNever: "Nie geprüft",
    stCheck: "Jetzt prüfen",
    stCheckMsg: "Prüfe jetzt die Anmeldung bei {app} für das Konto {acc} (Profil {sp}) mit der Skill alba-health. [alba-health:{key}:{id}]",
    stBusy: "Prüfe…",
    loginHint: "Erscheint das sichere Anmeldeblatt unten nicht, öffne es in Crew.",
    loginOpen: "Anmeldeblatt öffnen",
    secNo: "Zugangsdaten noch nicht eingegeben",
    secYes: "Zugangsdaten vorhanden: auf Prüfen drücken",
    secVerify: "Prüfen",
    secCopy: "Befehl kopieren",
    secCopied: "Kopiert",
    secSafe: "Nur einmal, auf deinem Computer. Das Passwort läuft weder über Alba noch über den Agenten: Du gibst es an der versteckten Eingabe im Terminal ein und es landet im Geheimnisspeicher des Systems.",
    secGmail: "1) Aktiviere die Bestätigung in zwei Schritten in deinem Google-Konto. 2) Erstelle ein App-Passwort (Name: Alba). 3) Kopiere den Befehl, füge ihn im Terminal ein und tippe das Passwort. 4) Komm zurück und drücke Prüfen.",
    secCal: "1) Öffne in Google Kalender die Kalendereinstellungen > Kalender integrieren > Geheime Adresse im iCal-Format und kopiere sie. 2) Kopiere den Befehl, füge ihn im Terminal ein und füge die Adresse ein. 3) Komm zurück und drücke Prüfen.",
    secLinkApp: "App-Passwörter",
    secLinkCal: "Kalendereinstellungen",
    secPhGmail: "App-Passwort hier einfügen",
    secPhCal: "Geheime iCal-Adresse hier einfügen",
    secSave: "Speichern und prüfen",
    secAsk: "Alba fragen",
    secGuide: "Ich führe dich durch die Schritte. Füge den Wert nur ins Feld unten ein, nie im Chat: Er landet im Geheimnisspeicher des Systems und der Agent sieht ihn nie.",
    secAskMsg: "Führe mich beim Verbinden von {app} für das Konto {acc} (Profil {sp}). Erkläre die Schritte einzeln mit den richtigen Links. Den Wert füge ich selbst ins sichere Feld der Quellen-Seite ein: Frag nicht danach und schreibe ihn nie in den Chat.",
    connAll: "Alles verbinden",
    connAllMsg: "Führe mich beim Verbinden all dieser Konten in einem Rutsch: {list}. Gruppiere die Schritte nach Typ (eine Erklärung für alle Gmail-App-Passwörter, eine für die iCal-Adressen usw.) mit den richtigen Links, damit ich alles zusammen vorbereite. Die Werte füge ich selbst in die sicheren Felder der Quellen-Seite ein, die alle gleichzeitig offen sind: Frag nicht danach und schreibe sie nie in den Chat.",
    setupReady: "Einrichtungsseite bereit.",
    setupOpen: "Im Browser öffnen",
    setupCopy: "Adresse kopieren",
    setupCopied: "Kopiert",
    unitItem: "Einträge",
    unitMail: "Mails",
    unitEvent: "Termine",
    unitFile: "Dateien",
    apiOff: "API in Google Cloud nicht aktiviert: aktivieren ↗",
    unitMsg: "Nachrichten",
    toastTitle: "Dein Brief ist fertig",
    toastOpen: "Brief öffnen",
    toastClose: "Schließen",
    toastMore: "weitere Neuigkeiten",
    toastUpdates: "Neuigkeiten",
    toastTodo: "zu tun",
    toastReminders: "Erinnerungen",
    toastLater: "Später",
    connectMsg: (e) => "Verbinde {n} mit Alba: führe mich Schritt für Schritt.".replace("{n}", e)
  },
  pt: {
    today: "Hoje",
    connections: "Fontes",
    emptyTitle: (e) => `Ainda não há resumo para ${e || "este espaço"}`,
    emptyBody: 'Ele roda sozinho às 8:00 em dias úteis. Para ter agora, pressione Cmd+K e escolha "Alba · Run now". Quando estiver pronto, aparece aqui, não no chat.',
    loading: "Carregando…",
    emptyTab: "vazio",
    moreIcons: "Mais ícones",
    iconSearch: "Procurar um ícone…",
    close: "Fechar",
    focusTitle: "Foco",
    focusNone: "Adicione uma conta a este perfil para escrever o que a Alba deve procurar.",
    focusReset: "Repor",
    aboutTitle: "Sobre você",
    aboutHint: "Uma linha sobre quem você é e o que faz: ajuda a Alba a julgar o que realmente importa para você, no resumo, nas sugestões do LinkedIn e nos resumos do Slack.",
    aboutPh: "Ex. Dirijo um pequeno estúdio de design, cuido de clientes e fornecedores e à noite organizo um clube de leitura.",
    showUnused: (e) => `+ ${e} conexões não usadas`,
    hideUnused: "Ocultar as não usadas",
    folderPh: "/caminho/da/pasta",
    heroPre: "A alvorada de",
    secPush: "Faça seu trabalho avançar",
    secTodos: "Principais tarefas",
    secUpdates: "Novidades",
    go: "Vamos lá",
    footMade: "Preparado para você pelo Alba usando",
    footApps: "seus apps",
    unread: "Não lidos",
    done: "Feito",
    freqTitle: "Quando ler {app}",
    freqEvery: "Cada brief",
    freqWeekly: "Só nos dias escolhidos",
    freqOff: "Nunca",
    freqHint: "Nos outros dias a fonte fica fora do brief.",
    avStatus: "Estado",
    schedTitle: "Quando sai o brief",
    schedHint: "Começa a esta hora nos dias escolhidos. Se o computador estiver desligado, começa assim que o ligar.",
    schedTime: "Hora",
    regen: "Atualizar brief",
    regenOn: "Em curso…",
    regenErr: "Falhou: tentar de novo",
    late: "atrasada",
    ageDays: (e) => e === 1 ? "desde ontem" : `há ${e} dias`,
    parked: "A rever",
    completed: (e) => `Concluídas (${e})`,
    dismiss: "Já não é preciso",
    archiveTask: "Arquivar",
    archiveAll: "Arquivar todas",
    reopen: "Reabrir",
    viaSource: "resolvida na origem",
    noTasks: "Nada pendente.",
    chooseIcon: "Escolher ícone",
    renameSpace: "Renomear",
    manageSpaces: "Gerir espaços",
    pickSpaceHint: "Selecione um espaço na barra abaixo para mudar o ícone",
    chooseColor: "Escolher cor",
    openIn: (e) => `Abrir em ${e}`,
    dragHint: "Arraste os ícones de perfil na barra abaixo para reordená-los.",
    remToChat: "Isso é para o chat completo: vou abrir.",
    cluck: "Có có!",
    teasers: ["Có có… lembrou-se de alguma coisa?", "Lembrou-se de algo que não quer esquecer?", "Ei… tem um minuto?", "Tenho boa memória, sabe?", "Diga lá, o resumo já está pronto.", "Algo de que vai precisar amanhã?"],
    teaseLate: (e) => e === 1 ? "Há uma coisa à espera há alguns dias…" : `Há ${e} coisas à espera há alguns dias…`,
    teasePending: (e) => e === 1 ? "Ainda tenho uma coisa para lembrar você, mas não digo qual." : `Ainda tenho ${e} coisas para lembrar você, mas não digo quais.`,
    teaseFresh: "Deixei um pensamento no resumo de hoje.",
    chatPlaceholder: "Escreva à Alba…",
    chatUnavailable: "Não consigo abrir o chat aqui. O Crew pode pedir para autorizar a Alba a usar o chat.",
    chatBack: "Lembretes",
    chatOpenCrew: "Abrir no Crew",
    goLines: ["Eu", "faço →"],
    chatAbout: "Iniciar um chat sobre isto",
    chatHint: "Escreva como fala, até “daqui a 3 dias preciso ligar para o dentista”. Se algo não estiver claro, eu pergunto.",
    remAsk: "Quando devo lembrar você?",
    remAskPh: "ex. amanhã, daqui a 3 dias, segunda",
    remHint: "Escreva como fala: “daqui a 3 dias preciso ligar para o dentista”.",
    remTalk: "Falar com a Alba",
    remTitle: "Alba lembra você",
    remHello: "Do que devo lembrar você?",
    remPlaceholder: "Lembre-me que daqui a 3 dias preciso…",
    remNext: "No próximo resumo",
    remPick: "Um dia específico",
    remSaved: (e) => `Feito: vou lembrar você ${e}.`,
    remNextLabel: "no resumo de amanhã",
    remOnDay: (e) => `no resumo de ${e}`,
    remPending: "Vou lembrar você",
    remDelete: "Remover",
    remSince: (e) => `pedido em ${e}`,
    ghOrgTitle: "Organizações do GitHub",
    ghOrgExclude: "Todas exceto estas",
    ghOrgInclude: "Só estas",
    ghOrgPh: "ex. org1, org2",
    ghOrgHint: "Filtra as notificações desta conta por organização. Deixe vazio para não filtrar.",
    liCoTitle: "Página da empresa",
    liCoPh: "ex. acme",
    liCoHint: "Escreva só o nome da página, não a URL completa: se a página é linkedin.com/company/acme/, escreva só acme.",
    liCoProfile: "Só o perfil pessoal",
    liCoBoth: "Perfil e página da empresa",
    liCoOnly: "Só a página da empresa",
    folderName: "Pasta local",
    defaultSpaces: ["Trabalho", "Pessoal"],
    voteUp: "Mais assim",
    voteDown: "Menos assim",
    goDone: "Iniciado",
    patTitle: "Arquivos a ler",
    patInclude: "Só estes (ex. *.md, notas/*)",
    patExclude: "Nunca estes (ex. *.log, arquivo/*)",
    patHint: "Padrões separados por vírgulas. Deixe ambos vazios para ler tudo.",
    webTitle: "O que acompanhar",
    webFree: "Busca livre, pelo meu perfil e pelo foco",
    webSites: "Só estes sites",
    webSitesPh: "ex. example.com, another.org",
    webBlockPh: "Nunca de: sites ou palavras, ex. example.com, fofoca",
    webHint: "A busca livre procura notícias sobre o que você escreveu no seu perfil e no foco deste app. Com uma lista, só esses sites são lidos.",
    webPh: "Dê um nome, ex. Notícias do setor",
    snailLines: ["Oi Alba, tudo bem por aqui?", "Estava só passando, tudo tranquilo?", "Belo dia para um passeio, não é?", "Fiz uma longa viagem para chegar até aqui, sabe?", "O gramado da esquina está bem cheio hoje."],
    snailReplies: ["Có có, tudo bem por aqui!", "Sim, um dia tranquilo até agora.", "Eu também, só esticando as pernas.", "Bem, você é mais lenta que eu, mas sempre chega!", "Tranquilo por aqui, venha quando quiser."],
    profile: "Perfil",
    deleteSpace: "Excluir perfil",
    bannerSub: "O que você precisa saber hoje, numa página",
    bannerDays: "Seg–Sex",
    bannerAccounts: "contas",
    bannerApps: "apps",
    bannerSpaces: "espaços",
    connTitle: "Fontes",
    connSub: (e) => `${e} contas conectadas. Escolha um espaço e adicione contas: elas ficam lá. As credenciais não são digitadas aqui: o acesso é pela integração do Crew ou pelo navegador.`,
    all: "Todos",
    newSpace: "+ Novo espaço",
    delSpace: "Excluir este espaço (está vazio)",
    addTo: (e) => `Adicionar a ${e}…`,
    createFirst: "Crie primeiro um espaço",
    pause: "Pausar",
    resume: "Retomar",
    remove: "Remover",
    add: "Adicionar",
    integration: "integração",
    page: "página aberta",
    readFail: "Não consigo ler as conexões salvas.",
    saveFail: "Falha ao salvar.",
    chatFail: "Não consigo abrir o chat daqui.",
    staleSources: "Algumas fontes não foram atualizadas a tempo: o resumo pode não estar em dia.",
    healthFailed: "A verificação de acessos de hoje falhou, depois de várias tentativas.",
    icalNote: "Calendário iCal: eventos recorrentes não são expandidos, só aparece a primeira ocorrência.",
    apps: { web: "Notícias da web sobre os seus temas", gmail: "Caixa de entrada, não lidos e com estrela", calendar: "Reuniões e compromissos de hoje", drive: "Arquivos modificados recentemente", slack: "Menções, DMs e canais escolhidos", discord: "Lido da página aberta, sem bot", jira: "Issues atribuídas a você", confluence: "Páginas que você observa", folder: "Procura o que você escreve no foco", claudecode: "Retome de onde parou", kiro: "Retome de onde parou", googlechat: "Mensagens diretas e marcações", linkedin: "Estatísticas e convites", notion: "Páginas e atualizações", linear: "Issues atribuídas", trello: "Cartões atribuídos e prazos", outlook: "E-mails do Outlook, não lidos e reuniões", teams: "Chats e canais do Teams, menções", telegram: "Mensagens e chats escolhidos (somente leitura)", youtrack: "Issues atribuídas e com prazo", github: "Notificações e pull requests" },
    connect: "Conectar",
    chatReset: "Nova conversa",
    chatResetOld: "Abri uma conversa nova. A antiga continua na lista de chats do Crew, mas não vou reabri-la.",
    lnkUrl: "Endereço (https://nome.youtrack.cloud)",
    lnkToken: "Token permanente",
    lnkGo: "Conectar",
    lnkOk: "Conectado · {n} issues",
    lnkNo: "Não conectado",
    lnkOff: "Desconectar",
    lnkSafe: "O token vai para o cofre de segredos do sistema (Chaveiro, Gerenciador de credenciais ou Secret Service): não é gravado nos arquivos do Alba e o agente nunca o vê.",
    lnkSync: "Atualizar agora",
    lnkRO: "Somente leitura",
    lnkWeak: "Nenhum cofre de segredos encontrado: o token fica em um arquivo privado na sua pasta de usuário (menos seguro). No Linux, instale libsecret-tools.",
    gId: "ID de cliente do Google (…apps.googleusercontent.com)",
    gSecret: "Segredo do cliente do Google",
    gSign: "Entrar com o Google",
    gWait: "Aguardando o login na aba do Google…",
    gHow: "Só uma vez: no Google Cloud Console ative a Gmail API e crie um ID de cliente OAuth do tipo «App para computador», depois cole aqui o ID e o segredo. O Alba só pede leitura do e-mail.",
    bLogin: "Entrar com o navegador",
    bMsg: "Abra a página do {app} no navegador do Crew para a conta {acc} (perfil {sp}), espere eu fazer login (eu assumo o controle) e avise quando vir a vista principal (por exemplo a caixa de entrada ou o calendário). Não clique em nada que altere algo e não leia nada ainda. [alba-login:{key}]",
    stOk: "Verificado {t}",
    stOld: "A verificar ({t})",
    stSignin: "Sessão expirada: entre novamente",
    stErr: "Falha na verificação",
    stNever: "Nunca verificado",
    stCheck: "Verificar agora",
    stCheckMsg: "Verifique agora o acesso do {app} para a conta {acc} (perfil {sp}) seguindo a skill alba-health. [alba-health:{key}:{id}]",
    stBusy: "Verificando…",
    loginHint: "Se a folha de login segura não aparecer abaixo, abra-a no Crew.",
    loginOpen: "Abrir a folha de login",
    secNo: "Credencial ainda não inserida",
    secYes: "Credencial presente: pressione Verificar",
    secVerify: "Verificar",
    secCopy: "Copiar comando",
    secCopied: "Copiado",
    secSafe: "Só uma vez, no seu computador. A senha não passa pelo Alba nem pelo agente: você a digita no prompt oculto do Terminal e ela vai para o cofre de segredos do sistema.",
    secGmail: "1) Ative a verificação em duas etapas na sua conta Google. 2) Crie uma senha de app (nome: Alba). 3) Copie o comando, cole no Terminal e digite a senha. 4) Volte aqui e pressione Verificar.",
    secCal: "1) No Google Agenda abra as configurações da agenda > Integrar agenda > Endereço secreto no formato iCal e copie. 2) Copie o comando, cole no Terminal e cole o endereço. 3) Volte aqui e pressione Verificar.",
    secLinkApp: "Senhas de app",
    secLinkCal: "Configurações da agenda",
    secPhGmail: "Cole aqui a senha de app",
    secPhCal: "Cole aqui o endereço secreto iCal",
    secSave: "Salvar e verificar",
    secAsk: "Perguntar à Alba",
    secGuide: "Eu guio você pelos passos. Cole o valor só no campo abaixo, nunca no chat: ele vai para o cofre de segredos do sistema e o agente não o vê.",
    secAskMsg: "Guie-me para conectar o {app} para a conta {acc} (perfil {sp}). Explique os passos um a um com os links certos. Eu mesmo colarei o valor no campo seguro da página Fontes: não o peça e nunca o escreva no chat.",
    connAll: "Conectar tudo",
    connAllMsg: "Guie-me para conectar todas estas contas de uma vez: {list}. Agrupe os passos por tipo (uma explicação para todas as senhas de app do Gmail, outra para os endereços iCal etc.) com os links certos para eu preparar tudo junto. Eu mesmo colarei os valores nos campos seguros da página Fontes, que abriram todos juntos: não os peça e nunca os escreva no chat.",
    setupReady: "Página de configuração pronta.",
    setupOpen: "Abrir no navegador",
    setupCopy: "Copiar endereço",
    setupCopied: "Copiado",
    unitItem: "itens",
    unitMail: "e-mails",
    unitEvent: "eventos",
    unitFile: "arquivos",
    apiOff: "API não ativada no Google Cloud: ative-a ↗",
    unitMsg: "mensagens",
    toastTitle: "Seu resumo está pronto",
    toastOpen: "Abrir o resumo",
    toastClose: "Fechar",
    toastMore: "mais novidades",
    toastUpdates: "novidades",
    toastTodo: "a fazer",
    toastReminders: "lembretes",
    toastLater: "Mais tarde",
    connectMsg: (e) => "Conecte {n} ao Alba: guie-me passo a passo.".replace("{n}", e)
  }
}, eo = (e) => qr[e], Dr = [
  {
    artist: "Katsushika Hokusai",
    title: "The Great Wave off Kanagawa",
    year: "c. 1831",
    url: "https://upload.wikimedia.org/wikipedia/commons/0/0a/The_Great_Wave_off_Kanagawa.jpg"
  },
  {
    artist: "Utagawa Hiroshige",
    title: "Sudden Shower over Shin-Ōhashi Bridge and Atake",
    year: "1857",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Hiroshige%2C_Sudden_shower_over_Shin-%C5%8Chashi_bridge_and_Atake%2C_1857.jpg/1920px-Hiroshige%2C_Sudden_shower_over_Shin-%C5%8Chashi_bridge_and_Atake%2C_1857.jpg"
  },
  {
    artist: "Caspar David Friedrich",
    title: "Wanderer above the Sea of Fog",
    year: "1818",
    url: "https://upload.wikimedia.org/wikipedia/commons/b/b9/Caspar_David_Friedrich_-_Wanderer_above_the_sea_of_fog.jpg"
  },
  {
    artist: "Caspar David Friedrich",
    title: "Monk by the Sea",
    year: "c. 1808-1810",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Friedrich%2C_Caspar_David_-_M%C3%B6nch_am_Meer_-_Alte_Nationalgalerie_in_Berlin.jpg/1920px-Friedrich%2C_Caspar_David_-_M%C3%B6nch_am_Meer_-_Alte_Nationalgalerie_in_Berlin.jpg"
  },
  {
    artist: "J.M.W. Turner",
    title: "The Fighting Temeraire",
    year: "1839",
    url: "https://upload.wikimedia.org/wikipedia/commons/3/30/The_Fighting_Temeraire%2C_JMW_Turner%2C_National_Gallery.jpg"
  },
  {
    artist: "John Constable",
    title: "The Hay Wain",
    year: "1821",
    url: "https://upload.wikimedia.org/wikipedia/commons/5/5e/John_Constable_-_The_Hay_Wain_%281821%29.jpg"
  },
  {
    artist: "Albert Bierstadt",
    title: "Among the Sierra Nevada Mountains, California",
    year: "1868",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Bierstadt_-_Among_the_Sierra_Nevada_Mountains_-_1868.jpg/1920px-Bierstadt_-_Among_the_Sierra_Nevada_Mountains_-_1868.jpg"
  },
  {
    artist: "Thomas Cole",
    title: "The Oxbow",
    year: "1836",
    url: "https://upload.wikimedia.org/wikipedia/commons/a/ac/Thomas_Cole_-_The_Oxbow_%28Met%29.jpg"
  },
  {
    artist: "Thomas Moran",
    title: "Grand Canyon of the Yellowstone",
    year: "1872",
    url: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Thomas_Moran_-_Grand_Canyon_of_the_Yellowstone.jpg"
  },
  {
    artist: "Winslow Homer",
    title: "Breezing Up (A Fair Wind)",
    year: "1873-1876",
    url: "https://upload.wikimedia.org/wikipedia/commons/9/96/Winslow_Homer_-_Breezing_Up_%28A_Fair_Wind%29_-_Google_Art_Project.jpg"
  },
  {
    artist: "Ivan Aivazovsky",
    title: "The Ninth Wave",
    year: "1850",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Ivan_Aivazovsky_-_The_Ninth_Wave_-_WGA00095.jpg/1920px-Ivan_Aivazovsky_-_The_Ninth_Wave_-_WGA00095.jpg"
  },
  {
    artist: "Frederic Edwin Church",
    title: "Twilight in the Wilderness",
    year: "1860",
    url: "https://upload.wikimedia.org/wikipedia/commons/9/91/Frederic_Edwin_Church_-_Twilight_in_the_Wilderness.jpg"
  },
  {
    artist: "Vincent van Gogh",
    title: "The Starry Night",
    year: "1889",
    url: "https://upload.wikimedia.org/wikipedia/commons/6/66/VanGogh-starry_night_ballance1.jpg"
  },
  {
    artist: "Katsushika Hokusai",
    title: 'Fine Wind, Clear Morning ("Red Fuji")',
    year: "c. 1830-1832",
    url: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Katsushika_Hokusai_-_Fine_Wind%2C_Clear_Morning_%28Gaif%C5%AB_kaisei%29_-_Google_Art_Project_cropped.jpg"
  },
  {
    artist: "Canaletto",
    title: "The Entrance to the Grand Canal, Venice",
    year: "c. 1730s",
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Canaletto_-_The_Entrance_to_the_Grand_Canal%2C_Venice_-_Google_Art_Project.jpg/1920px-Canaletto_-_The_Entrance_to_the_Grand_Canal%2C_Venice_-_Google_Art_Project.jpg"
  }
], Tn = (e) => e === "page" || e === "pagina aperta", Mn = [
  "linear-gradient(135deg,#f59e0b 0%,#ef4444 55%,#8b5cf6 100%)",
  "linear-gradient(135deg,#0ea5e9 0%,#6366f1 55%,#a855f7 100%)",
  "linear-gradient(135deg,#10b981 0%,#0ea5e9 55%,#6366f1 100%)",
  "linear-gradient(135deg,#f43f5e 0%,#ec4899 55%,#8b5cf6 100%)",
  "linear-gradient(135deg,#f59e0b 0%,#f43f5e 55%,#6366f1 100%)",
  "linear-gradient(135deg,#14b8a6 0%,#22c55e 55%,#eab308 100%)",
  "linear-gradient(135deg,#8b5cf6 0%,#ec4899 55%,#f59e0b 100%)",
  "linear-gradient(135deg,#0ea5e9 0%,#14b8a6 55%,#22c55e 100%)",
  "linear-gradient(135deg,#ef4444 0%,#f97316 55%,#eab308 100%)",
  "linear-gradient(135deg,#6366f1 0%,#8b5cf6 55%,#ef4444 100%)",
  "linear-gradient(135deg,#eab308 0%,#84cc16 55%,#06b6d4 100%)",
  "linear-gradient(135deg,#d946ef 0%,#6366f1 55%,#14b8a6 100%)",
  "linear-gradient(135deg,#f97316 0%,#eab308 55%,#10b981 100%)",
  "linear-gradient(135deg,#06b6d4 0%,#3b82f6 55%,#d946ef 100%)",
  "linear-gradient(135deg,#ef4444 0%,#8b5cf6 55%,#0ea5e9 100%)"
], Br = (e) => {
  const p = String(e || "");
  let u = 0;
  for (let C = 0; C < p.length; C++) u = u * 31 + p.charCodeAt(C) >>> 0;
  return Mn[p ? u % Mn.length : 0];
}, Fn = Dr, In = (e) => {
  const p = String(e || "");
  let u = 0;
  for (let C = 0; C < p.length; C++) u = u * 31 + p.charCodeAt(C) >>> 0;
  return Fn[p ? u % Fn.length : 0];
}, ba = [
  { key: "gmail", name: "Gmail", hint: "Posta in arrivo, non letti e con stella", color: "#EA4335", Icon: yr },
  { key: "calendar", name: "Google Calendar", hint: "Riunioni e impegni di oggi", color: "#4285F4", Icon: kr },
  { key: "drive", name: "Google Drive", hint: "File modificati di recente", color: "#1FA463", Icon: wr },
  { key: "slack", name: "Slack", hint: "Menzioni, DM e canali scelti", color: "#E01E5A", Icon: Cr },
  { key: "discord", name: "Discord", hint: "Letto dalla pagina aperta, senza bot", color: "#5865F2", Icon: Sr },
  { key: "linkedin", name: "LinkedIn", hint: "Statistiche del profilo, post, inviti e lavori", color: "#0A66C2", Icon: zr },
  { key: "notion", name: "Notion", hint: "Pagine e aggiornamenti", color: "#9B9A97", Icon: Ar },
  { key: "linear", name: "Linear", hint: "Issue assegnate", color: "#5E6AD2", Icon: Nr },
  { key: "trello", name: "Trello", hint: "Schede assegnate e scadenze", color: "#0079BF", Icon: Lr },
  { key: "github", name: "GitHub", hint: "Notifiche e pull request", color: "#8B949E", Icon: Tr },
  { key: "outlook", name: "Outlook", hint: "", color: "#0078D4", Icon: Fr },
  { key: "teams", name: "Microsoft Teams", hint: "", color: "#6264A7", Icon: Ir },
  { key: "telegram", name: "Telegram", hint: "", color: "#26A5E4", Icon: Mr },
  { key: "youtrack", name: "YouTrack", hint: "", color: "#FF318C", Icon: Er },
  { key: "googlechat", name: "Google Chat", hint: "Messaggi diretti e tag", color: "#00897B", Icon: ut },
  { key: "jira", name: "Jira", hint: "Issue assegnate a me", color: "#0052CC", Icon: Kn },
  { key: "confluence", name: "Confluence", hint: "Pagine che osservo", color: "#172B4D", Icon: Eo },
  { key: "web", name: "Web", hint: "Notizie dal web sui tuoi temi", color: "#0EA5E9", Icon: Yn },
  { key: "folder", name: "Local folder", hint: "Cerca quello che scrivi nel focus", color: "#64748B", Icon: Xt },
  { key: "claudecode", name: "Claude Code", hint: "Riprendi da dove avevi lasciato", color: "#D97757", Icon: Qn },
  { key: "kiro", name: "Kiro", hint: "Riprendi da dove avevi lasciato", color: "#6366F1", Icon: Lo }
], ao = {
  briefcase: lr,
  home: sr,
  user: ir,
  users: rr,
  heart: or,
  star: nr,
  code: tr,
  rocket: ar,
  book: er,
  school: Xo,
  cart: Jo,
  camera: Zo,
  music: Qo,
  plane: Yo,
  coffee: Ko,
  wallet: Vo,
  building: Uo,
  game: $o,
  fitness: Wo,
  idea: Go,
  globe: Yn,
  folder: Xt,
  sparkles: Qn,
  leaf: _o,
  wrench: jo,
  palette: Ro,
  shield: Ho,
  cloud: Oo,
  sun: Bo,
  moon: Do,
  bike: qo,
  car: Po
}, Or = Kn, Hr = cr, Rr = (e) => /lavor|work|ufficio|office|azienda|company|trabaj|trabalh|travail|arbeit|bureau|büro/i.test(e) ? "briefcase" : /person|privat|casa|home|famil|pessoal|maison|zuhause/i.test(e) ? "user" : "folder", jr = "Anchor Apple Archive Atom Award Baby Backpack Banknote Beaker Beer Bird Bone Bookmark Bot Brain Bug Bus Cake Calculator Candy Carrot Cat ChefHat Church Clapperboard Clock Compass Cookie Cpu Crown Diamond Dna Dog DollarSign Drama Droplet Drum Egg Factory Feather Fish FlaskConical Flag Flame Flower Footprints Gem Gift Glasses Guitar Hammer Hand Headphones Hotel Hourglass IceCream Image Key Landmark Languages Laptop Library LifeBuoy Lock Map MapPin Medal Mic Microscope Mountain Newspaper Paintbrush Paperclip PawPrint Pen Pencil Phone PiggyBank Pill Pizza Plug Popcorn Puzzle Radio Ruler Sailboat Sandwich Scale Scissors Server Ship Shirt ShoppingBag Smile Snowflake Soup Sprout Stethoscope Store Syringe Tag Target Telescope Tent Terminal Ticket Timer Train Trees Trophy Truck Tv Umbrella Utensils Video Waves Wheat Wifi Wind Wine Zap".split(" "), Ia = (e) => {
  var p;
  return (p = Io) == null ? void 0 : p[e];
}, to = (e) => ao[e] ?? (e.startsWith("lu:") ? Ia(e.slice(3)) : void 0), no = (e, p) => {
  var u;
  return to(((u = e.spaceIcons) == null ? void 0 : u[p]) ?? Rr(p)) ?? Xt;
}, En = ["#F59E0B", "#8B5CF6", "#10B981", "#EC4899", "#3B82F6", "#EF4444"], Ln = ["#EF4444", "#F97316", "#F59E0B", "#EAB308", "#84CC16", "#22C55E", "#10B981", "#14B8A6", "#06B6D4", "#0EA5E9", "#3B82F6", "#6366F1", "#8B5CF6", "#A855F7", "#D946EF", "#EC4899", "#F43F5E", "#FB7185", "#FDBA74", "#A3E635", "#2DD4BF", "#7DD3FC", "#C4B5FD", "#78716C", "#94A3B8", "#64748B", "#A16207", "#0F766E", "#1E3A8A", "#E11D48", "#65A30D", "#0284C7", "#9A3412"], yt = (e, p) => {
  var u;
  return ((u = e.spaceColors) == null ? void 0 : u[p]) ?? En[Math.max(0, e.spaces.indexOf(p)) % En.length];
}, oo = { accounts: {}, spaces: (() => {
  try {
    return eo(Xn(Qt())).defaultSpaces;
  } catch {
    return ["Work", "Personal"];
  }
})() }, ro = "/api/apps/alba/config", io = "/apps/alba/api/config-patch", so = (e) => an.post(io, { ops: e });
function et() {
  const [e, p] = B(Qt);
  ae(() => {
    const C = document.documentElement, o = new MutationObserver(() => p(Qt()));
    return o.observe(C, { attributes: !0, attributeFilter: ["lang"] }), () => o.disconnect();
  }, []);
  const u = Xn(e);
  return { code: e, lang: u, t: eo(u) };
}
function _r() {
  const e = mt(), { code: p } = et();
  ae(() => {
    let u = !1;
    return e.get(ro).then((C) => {
      const o = (C == null ? void 0 : C.config) ?? C ?? {};
      if (!u && o.lang !== p) return e.post(io, { ops: [{ op: "set", fields: { lang: p } }] });
    }).catch(() => {
    }), () => {
      u = !0;
    };
  }, [p]);
}
let Ha = oo, Zt = !1;
const xt = /* @__PURE__ */ new Set();
let lo, Pn, vt = {}, an = null, co = () => {
}, tn = () => {
};
const Mt = () => xt.forEach((e) => e()), qn = () => an.get(ro).then((e) => {
  const p = (e == null ? void 0 : e.config) ?? e;
  return p && typeof p == "object" ? p : {};
});
function Gr() {
  qn().then((e) => {
    e.accounts && (Ha = { ...oo, ...e });
  }).catch(() => co()).finally(() => {
    Zt = !0, Mt();
  }), lo = setInterval(() => {
    qn().then((e) => {
      const p = vt.accounts === void 0;
      Ha = { ...Ha, brief: e.brief, tasks: e.tasks, reminders: e.reminders, health: e.health, ...p && e.accounts ? { accounts: e.accounts } : {} }, Mt();
    }).catch(() => {
    });
  }, 15e3);
}
function Wt(e) {
  Ha = { ...Ha, ...e }, vt = { ...vt, ...e }, Mt(), clearTimeout(Pn), Pn = setTimeout(async () => {
    const p = vt;
    vt = {};
    try {
      await so([{ op: "set", fields: p }]);
    } catch {
      tn();
    }
  }, 400);
}
async function Dn(e, p) {
  Ha = { ...Ha, reminders: e(Ha.reminders ?? []) }, Mt();
  try {
    await so([p]);
  } catch {
    tn();
  }
}
const Bn = (e) => String(e).padStart(2, "0"), St = (e = /* @__PURE__ */ new Date()) => `${e.getFullYear()}-${Bn(e.getMonth() + 1)}-${Bn(e.getDate())}`;
function Ft() {
  const e = mt(), p = Jn(), { t: u } = et(), [, C] = B(0);
  return an = e, co = () => p(u.readFail), tn = () => p(u.saveFail), ae(() => {
    const o = () => C((y) => y + 1);
    return xt.add(o), xt.size === 1 && Gr(), () => {
      xt.delete(o), xt.size === 0 && (clearInterval(lo), Zt = !1);
    };
  }, []), {
    cfg: Ha,
    loaded: Zt,
    save: (o) => Wt({ accounts: o.accounts, spaces: o.spaces, spaceIcons: o.spaceIcons, spaceColors: o.spaceColors, focus: o.focus, schedule: o.schedule, frequency: o.frequency, about: o.about, aboutBySpace: o.aboutBySpace }),
    saveBrief: (o) => Wt({ brief: o }),
    saveTasks: (o) => Wt({ tasks: o }),
    addReminder: (o) => Dn((y) => y.some((G) => G.id === o.id) ? y : [...y, o], { op: "reminder_add", reminder: o }),
    removeReminder: (o) => Dn((y) => y.filter((G) => G.id !== o), { op: "reminder_remove", id: o })
  };
}
const Ue = "*", po = "alba.filter", $t = /* @__PURE__ */ new Set();
let Jt = Ue;
try {
  Jt = localStorage.getItem(po) ?? Ue;
} catch {
}
function nn() {
  const [, e] = B(0);
  return ae(() => {
    const u = () => e((C) => C + 1);
    return $t.add(u), () => void $t.delete(u);
  }, []), [Jt, (u) => {
    Jt = u;
    try {
      localStorage.setItem(po, u);
    } catch {
    }
    $t.forEach((C) => C());
  }];
}
const Wr = (e) => {
  var p, u;
  return [
    ...(e.tasks ?? ((p = e.brief) == null ? void 0 : p.todos) ?? []).filter((C) => (C.status ?? "open") === "open"),
    ...((u = e.brief) == null ? void 0 : u.updates) ?? []
  ];
}, uo = (e) => Array.from(/* @__PURE__ */ new Set([...e.spaces, ...Wr(e).map((p) => p.space).filter(Boolean)])), $r = (e) => Object.values(e.accounts).reduce((p, u) => p + u.length, 0), Ur = (e) => (e.replace(/@.*/, "").match(/[A-Za-z0-9]/g) ?? ["?"]).slice(0, 2).join("").toUpperCase(), Vr = `
.mb{position:relative;color:var(--text);flex:1;min-height:0;overflow:hidden;font-family:var(--font-body,inherit);display:flex;flex-direction:column}
.mb .scroll{flex:1;min-height:0;overflow-y:auto;padding:28px 32px 14px;display:flex;flex-direction:column}
.mb *{box-sizing:border-box}
.mb h1{font-size:26px;font-weight:700;letter-spacing:-.02em;margin:0;color:var(--text-strong)}
.mb .sub{color:var(--muted);margin:4px 0 0;font-size:14px}
.mb .serif{font-family:"Iowan Old Style","Palatino Linotype",Palatino,Georgia,"Times New Roman",serif}
.mb .cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:18px}
.mb .card{background:var(--card);border:1px solid var(--border);border-radius:16px;padding:16px;transition:transform .15s,box-shadow .15s}
.mb .card:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,0,0,.18)}
.mb .head{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.mb .tile{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;flex:none}
.mb .head b{display:block;font-size:15px;color:var(--text-strong)}.mb .head span{font-size:12px;color:var(--muted)}
.mb .count{margin-left:auto;font-size:12px;font-weight:600;padding:3px 9px;border-radius:99px;background:var(--bg-elevated);color:var(--muted)}
.mb .acc.ghost{visibility:hidden;pointer-events:none}
.mb .acc{display:flex;flex-wrap:nowrap;align-items:center;gap:10px;padding:8px;border-radius:12px;background:var(--bg-elevated);margin-bottom:8px}
.mb .acc>.av{flex:none}.mb .acc>input.l{flex:1 1 110px!important;min-width:100px!important}.mb .acc>.tag{flex:0 1 auto;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.mb .accinfo{display:flex;align-items:center;gap:8px;flex:1 1 auto;min-width:0}
.mb .accinfo select{flex:none;max-width:45%;margin-left:auto}
.mb .acctools{flex:none;display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:6px;width:96px}
.mb .acc.off{opacity:.5}
.mb .av{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:700;color:#fff;flex:none}
.mb .acc input.l{flex:1;min-width:0;background:transparent;border:0;color:var(--text-strong);font-size:13px;outline:none}
.mb .orginput{background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:7px 10px;color:var(--text-strong);font-size:13px;font:inherit}
.mb .orginput:focus{border-color:var(--border-hover);outline:none}
/* account non ancora collegato: il tasto per collegarlo richiama l'attenzione con un anello che si allarga e svanisce */
.mb .ib.need{position:relative;color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}
.mb .ib.need::after{content:"";position:absolute;inset:-1px;border-radius:inherit;border:1.5px solid var(--accent);pointer-events:none;animation:albaNeed 1.9s cubic-bezier(.2,.7,.3,1) infinite}
@keyframes albaNeed{0%{opacity:.85;transform:scale(1)}70%{opacity:0;transform:scale(1.45)}100%{opacity:0;transform:scale(1.45)}}
@media (prefers-reduced-motion:reduce){.mb .ib.need::after{animation:none;opacity:0}}
.mb select,.mb .add input{background:var(--card);color:var(--text);border:1px solid var(--border);border-radius:8px;padding:5px 8px;font-size:12px}
.mb .ib{background:transparent;border:0;color:var(--muted);cursor:pointer;padding:5px;border-radius:8px;display:grid;place-items:center}
.mb .ib:hover{background:var(--bg-hover);color:var(--text-strong)}
.mb .add{display:flex;gap:8px;margin-top:4px}.mb .add input{flex:1;min-width:0;padding:8px 10px;font-size:13px}
.mb .tabs{position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 -32px 28px;padding:12px 32px;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--border)}
.mb .tabbtn{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--border);background:var(--card);color:var(--text);border-radius:99px;padding:7px 14px;font-size:13px;font-weight:600;cursor:pointer;transition:all .12s}
.mb .tabbtn:hover{border-color:var(--border-hover)}
.mb .tabbtn.on{color:#fff;border-color:transparent;box-shadow:0 4px 14px rgba(0,0,0,.25)}
.mb .tabbtn kbd{font:inherit;font-size:10px;opacity:.6;border:1px solid currentColor;border-radius:4px;padding:0 4px}
.mb .dot{width:8px;height:8px;border-radius:50%}
.mb .tabbtn small{font-size:11px;opacity:.75}
.mb .newspace{background:var(--card);color:var(--text);border:1px dashed var(--border-hover);border-radius:99px;padding:7px 14px;font-size:13px;width:150px}
.mb .empty{border-style:dashed;background:transparent;opacity:.85}
.mb .tag{font-size:11px;padding:2px 8px;border-radius:99px;background:var(--bg-elevated);color:var(--muted)}
.mb .topbar{position:relative;z-index:15;display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin:-28px -32px 22px;padding:14px 32px 12px;border-bottom:1px solid transparent}
.mb .fchips{display:flex;gap:6px;align-items:center;flex:none}
.mb .topbar .banner{align-self:stretch;min-height:46px;flex:1 1 280px}
.mb .mainTabs{display:flex;gap:4px;padding:4px;border-radius:14px;background:var(--bg-elevated);width:fit-content;flex:none}
.mb .banner{position:relative;overflow:hidden;flex:1;min-width:0;display:grid;grid-template-columns:1fr auto;align-items:center;gap:14px;padding:5px 14px 5px 18px;min-height:46px;border-radius:12px;color:var(--text-strong);
  background:var(--card);border:1px solid var(--border);--grad:linear-gradient(135deg,#f59e0b 0%,#ef4444 55%,#8b5cf6 100%)}
.mb .banner:after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:var(--grad);opacity:.9}
.mb .banner .bt>svg{color:#f59e0b}
.mb .banner .st.sched{border:0;color:inherit;font:inherit;font-size:12px;cursor:pointer;display:inline-flex;gap:4px;align-items:baseline}.mb .banner .st.sched:hover{border-color:var(--border-strong);color:var(--text-strong)}
.mb .schedpop{position:absolute;transform:translateX(-50%);top:calc(100% - 8px);z-index:40;width:290px;max-width:calc(100% - 32px);box-sizing:border-box;background:var(--card);color:var(--text);border:1px solid var(--border);border-radius:14px;padding:14px;box-shadow:0 12px 32px rgba(0,0,0,.35);display:flex;flex-direction:column;gap:10px}
.mb .schedpop h4{margin:0;font-size:13px}.mb .schedpop p{margin:0;font-size:11.5px;color:var(--muted);line-height:1.4}
.mb .schedpop select{font:inherit;font-size:15px;padding:6px 8px;border:1px solid var(--border);border-radius:8px;background:var(--bg);color:var(--text)}
.mb .schedpop input[type=time]{font:inherit;font-size:15px;padding:6px 8px;border:1px solid var(--border);border-radius:8px;background:var(--bg);color:var(--text);width:max-content}
.mb .schedpop .days{display:flex;flex-wrap:wrap;gap:6px}.mb .schedpop .days button{border:1px solid var(--border);background:var(--bg);color:var(--text);border-radius:99px;padding:5px 10px;font:inherit;font-size:12px;cursor:pointer}.mb .schedpop .days button.on{background:#C2410C;border-color:transparent;color:#fff}
.mb .card{position:relative}.mb .ib.spin svg{animation:albaSpin 1s linear infinite;transform-origin:50% 50%}.mb .acc .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;color:var(--text)}.mb .card.up{z-index:60}
.mb .av{position:relative;border:0;padding:0;cursor:pointer;font-family:inherit}
.mb .sdot{position:absolute;right:-2px;bottom:-2px;width:11px;height:11px;border-radius:50%;border:2px solid var(--bg-elevated);box-sizing:border-box;background:#6b7280}
.mb .sdot.ok{background:#22c55e}.mb .sdot.warn{background:#eab308}.mb .sdot.bad{background:#ef4444}.mb .sdot.none,.mb .acc.off .sdot{background:#6b7280}
.mb .sdot.busy{animation:albaPulse 1s ease-in-out infinite}
.mb .acc{position:relative}
.mb .avpop{position:absolute;left:0;top:calc(100% + 6px);z-index:30;width:280px;max-width:calc(100vw - 48px);box-sizing:border-box;background:var(--card);color:var(--text);border:1px solid var(--border);border-radius:12px;padding:12px;box-shadow:0 12px 32px rgba(0,0,0,.35);display:flex;flex-direction:column;gap:6px;font-size:12px}
.mb .avpop b{font-size:13px;word-break:break-all}.mb .avpop .r{display:flex;gap:6px;align-items:center;color:var(--muted)}.mb .avpop .r i{width:9px;height:9px;border-radius:50%;flex:none;background:#6b7280}.mb .avpop .r.ok i{background:#22c55e}.mb .avpop .r.warn i{background:#eab308}.mb .avpop .r.bad i{background:#ef4444}.mb .avpop .r.ok,.mb .avpop .r.warn,.mb .avpop .r.bad{color:var(--text)}
.mb .fpop{position:absolute;right:0;top:calc(100% + 6px);z-index:30;width:270px;max-width:calc(100vw - 48px);box-sizing:border-box;background:var(--card);color:var(--text);border:1px solid var(--border);border-radius:12px;padding:12px;box-shadow:0 12px 32px rgba(0,0,0,.35)}.mb .ib.act{color:#C2410C}
.mb .fpop .fq,.mb .avpop .fq{display:flex;flex-direction:column;gap:7px;margin-top:6px;padding-top:9px;border-top:1px solid var(--border)}.mb .fpop .fq{display:flex;flex-direction:column;gap:7px}.mb .fpop .fq h5{margin:0;font-size:12.5px}.mb .fpop .fq label{display:flex;gap:7px;align-items:center;font-size:12.5px;cursor:pointer}.mb .fpop .fq .days{display:flex;flex-wrap:wrap;gap:5px;margin:-2px 0 0 22px}.mb .fpop .fq .days button{border:1px solid var(--border);background:var(--bg);color:var(--text);border-radius:99px;padding:3px 8px;font:inherit;font-size:11.5px;cursor:pointer}.mb .fpop .fq .days button.on{background:#C2410C;border-color:transparent;color:#fff}.mb .fpop .fq p{margin:0;font-size:11px;color:var(--muted);line-height:1.4}
.mb .avpop .fq h5{margin:0;font-size:12px;color:var(--text)}.mb .avpop .fq label{display:flex;gap:7px;align-items:center;font-size:12.5px;cursor:pointer;color:var(--text)}.mb .avpop .fq .days{display:flex;flex-wrap:wrap;gap:5px;margin:-2px 0 0 22px}.mb .avpop .fq .days button{border:1px solid var(--border);background:var(--bg);color:var(--text);border-radius:99px;padding:3px 8px;font:inherit;font-size:11.5px;cursor:pointer}.mb .avpop .fq .days button.on{background:#C2410C;border-color:transparent;color:#fff}.mb .avpop .fq p{margin:0;font-size:11px;color:var(--muted);line-height:1.4}
.mb .freq{display:inline-flex;align-items:center;gap:5px;margin-top:4px;padding:2px 9px;border:1px solid var(--border);border-radius:99px;background:transparent;color:var(--muted);font:inherit;font-size:11.5px;cursor:pointer}.mb .freq:hover{border-color:var(--border-hover);color:var(--text)}
.mb .freqpop{position:absolute;left:50%;transform:translateX(-50%);top:78px;z-index:30;width:270px;max-width:calc(100% - 20px);box-sizing:border-box;background:var(--card);color:var(--text);border:1px solid var(--border);border-radius:14px;padding:14px;box-shadow:0 12px 32px rgba(0,0,0,.35);display:flex;flex-direction:column;gap:9px}
.mb .freqpop h4{margin:0;font-size:13px}.mb .freqpop label{display:flex;gap:8px;align-items:center;font-size:13px;cursor:pointer}.mb .freqpop .days{display:flex;flex-wrap:wrap;gap:5px;margin:-2px 0 0 24px}.mb .freqpop .days button{border:1px solid var(--border);background:var(--bg);color:var(--text);border-radius:99px;padding:4px 9px;font:inherit;font-size:11.5px;cursor:pointer}.mb .freqpop .days button.on{background:#C2410C;border-color:transparent;color:#fff}.mb .freqpop p{margin:0;font-size:11.5px;color:var(--muted);line-height:1.4}
.mb .banner .refresh{margin-left:auto;align-self:center;position:relative;z-index:2}.mb .banner .refresh:disabled{opacity:.7;cursor:default}.mb .banner .refresh.spin svg{animation:albaSpin 1s linear infinite;transform-origin:50% 50%}@keyframes albaSpin{to{transform:rotate(360deg)}}.mb .banner .refresh.spin{animation:albaPulse 1.2s ease-in-out infinite}@keyframes albaPulse{50%{opacity:.55}}
.mb .banner .bt{display:flex;align-items:center;gap:10px;min-width:0;position:relative;z-index:1}
.mb .banner b{font-size:17px;letter-spacing:-.01em}
.mb .banner small{font-size:11px;opacity:.75;font-weight:600}
.mb .banner .bs{font-size:12px;opacity:.88;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mb .banner .stats2{justify-self:end;display:flex;gap:8px;position:relative;z-index:1}
.mb .banner .mainTabs{position:relative;z-index:2;background:rgba(0,0,0,.28);backdrop-filter:blur(8px)}
.mb .banner .maintab{color:var(--muted)}
.mb .banner .maintab.on{background:var(--accent);color:var(--accent-fg)}
.mb .banner .st{background:var(--bg);border:1px solid var(--border);color:var(--muted);border-radius:8px;padding:3px 10px;font-size:12px;white-space:nowrap}
.mb .banner .st b{color:var(--text-strong)}
.mb .banner .st b{font-size:13px;margin-right:4px}
.mb .banner small{font-size:11px;opacity:.75;font-weight:600}
@media (max-width:900px){.mb .banner .bs{display:none}}
@media (max-width:700px){.mb .banner .stats2{display:none}}
.mb .maintab{display:inline-flex;align-items:center;gap:8px;border:0;background:transparent;color:var(--muted);font-size:14px;font-weight:600;padding:8px 16px;border-radius:10px;cursor:pointer}
.mb .maintab.on{background:var(--accent);color:var(--accent-fg)}
.mb .pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:99px;font-size:12px;font-weight:600;color:#fff}

/* ---- Oggi: schema "brief" ---- */
.mb .paper{position:relative;max-width:none;margin:0;padding:0 76px}
.mb .stage{position:relative}
.mb .vside{position:absolute;top:50%;font-family:Didot,"Bodoni 72","Bodoni MT","Playfair Display","Iowan Old Style",Georgia,serif;font-style:italic;font-weight:400;font-size:clamp(30px,2.5vw,40px);letter-spacing:.07em;line-height:1;white-space:nowrap;color:var(--text-strong);writing-mode:vertical-rl;font-variant-numeric:lining-nums;font-feature-settings:"lnum" 1;text-transform:uppercase}
.mb .vleft{left:-60px;transform:translateY(-50%) rotate(180deg)}
.mb .vright{right:-60px;transform:translateY(-50%) rotate(180deg)}
.mb .mark{display:grid;place-items:center;margin:0 0 18px}
.mb .hero{position:relative;height:clamp(260px,40vh,440px);border-radius:3px;overflow:hidden;display:grid;place-items:center;text-align:center;
  background-size:cover;background-position:center 42%;box-shadow:inset 0 0 0 1px rgba(255,255,255,.07),0 18px 40px -24px rgba(0,0,0,.6)}
.mb .hero .ttl{position:relative;color:#fff;line-height:.95;text-shadow:0 1px 2px rgba(0,0,0,.45),0 4px 28px rgba(0,0,0,.55)}
.mb .hero .ttl i{display:block;font-size:clamp(22px,2.2vw,30px);margin-bottom:8px;opacity:.94}
.mb .hero .ttl b{display:block;font-weight:400;font-size:clamp(56px,8vw,96px);letter-spacing:-.015em}
.mb .unreadwrap{position:absolute;right:-56px;bottom:6px}
.mb .unreadbtn{color:var(--muted);background:var(--card);border:1px solid var(--border);box-shadow:0 2px 8px rgba(0,0,0,.18)}
.mb .unreadbtn:hover{color:var(--text-strong)}
.mb .unreadpop{position:absolute;top:calc(100% + 8px);right:0;z-index:30;width:min(360px,calc(100vw - 48px));box-sizing:border-box;background:var(--card);color:var(--text);border:1px solid var(--border);border-radius:14px;padding:14px 16px;box-shadow:0 18px 44px rgba(0,0,0,.4);font-style:normal;font-size:13px;line-height:1.4}
.mb .unreadpop b{display:block;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);margin-bottom:8px}
.mb .unreadpop ul{margin:0;padding-left:18px;display:grid;gap:6px}
.mb .cap{display:flex;justify-content:space-between;align-items:baseline;gap:24px;font-size:11px;letter-spacing:.04em;color:var(--muted);margin:9px 0 40px}
.mb .cap .who{text-transform:uppercase;letter-spacing:.09em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
.mb .cap .art{font-style:italic;white-space:nowrap;flex:none}
@media (max-width:700px){.mb .cap .who{display:none}}
.mb .lead{font-style:italic;font-size:clamp(24px,2.3vw,33px);line-height:1.28;color:var(--muted);margin:0 0 44px;max-width:38em;text-wrap:balance}
.mb .cols{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:72px;align-items:start}
.mb .cols>div{min-width:0}
@media (max-width:1100px){.mb .cols{grid-template-columns:1fr;gap:0}}
.mb .sec{display:flex;align-items:flex-end;justify-content:space-between;margin:0 0 18px}
/* scheda compatta: titolo di sezione e azione sulla stessa riga, il testo sotto a tutta larghezza; alta quanto il contenuto */
.mb .sect.push{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"head go" "body body";column-gap:24px;row-gap:12px;align-items:center;background:var(--card);border:1px solid var(--border);border-radius:16px;padding:20px 30px 24px;overflow:visible}
.mb .sect.push .sec{display:contents}
.mb .sect.push .sec h2{grid-area:head;margin:0;font-size:22px;letter-spacing:.01em;line-height:1.15;color:var(--muted)}
.mb .sect.push .golink{grid-area:go;margin:0;display:inline-flex;align-items:center;gap:6px}
.mb .sect.push .pushbody{grid-area:body;min-width:0}
.mb .sect.push .pushbody h3{margin:0 0 6px;font-size:19px}
.mb .sect.push .pushbody p{margin:0}
/* l'uovo resta, ma piccolo e fermo: un segno accanto all'azione scritta, non un pulsante-giocattolo */
.mb .sect.push .go{display:inline-flex;align-items:center;gap:10px;width:auto;height:auto;margin:0;padding:5px 14px 5px 8px;border-radius:99px;border:1px solid var(--border);background:transparent;transform:none;transition:background .15s,border-color .15s}
.mb .sect.push .go:hover{transform:none;background:var(--bg-elevated);border-color:var(--border-strong)}
.mb .sect.push .go.hatched{transform:none}
.mb .sect.push .go .burst{position:static;width:26px;height:26px;flex:none;filter:none}
.mb .sect.push .go .golbl{display:inline-grid}
.mb .sect.push .go .golbl i{grid-area:1/1;font-style:italic;transition:opacity .25s}
.mb .sect.push .go .golbl i.off{opacity:0;visibility:hidden}
.mb .sect.push .go span{position:static;color:var(--text-strong);font-style:italic;font-weight:400;font-size:17px;line-height:1.1;white-space:nowrap}
.mb .sect.push .go.hatched span{color:var(--muted)}
.mb .sect.push .gocheck{position:static;opacity:0}
.mb .sect.push:hover .gocheck,.mb .sect.push .gocheck:focus-visible{opacity:1}
.mb .sect.push .gocard{left:auto;right:0;top:calc(100% + 10px)}
@media (max-width:640px){.mb .sect.push{grid-template-columns:1fr;grid-template-areas:"head" "body" "go";padding:20px}.mb .sect.push .golink{justify-self:start}}
.mb .sec h2{font-style:italic;font-weight:400;font-size:30px;margin:0;color:var(--text-strong)}
.mb .golink{position:relative;flex:none}
.mb .go{position:relative;width:118px;height:132px;margin:-42px 0 -42px;border:0;background:none;padding:0;cursor:pointer;transform:rotate(-9deg);transition:transform .25s cubic-bezier(.2,1.4,.4,1);font-family:inherit}
.mb .go:hover{transform:rotate(-3deg) scale(1.08)}
.mb .gocheck{position:absolute;right:-2px;bottom:4px;width:24px;height:24px;border-radius:50%;border:1px solid var(--border-strong);background:var(--card);color:var(--muted);display:grid;place-items:center;cursor:pointer;padding:0;opacity:0;transition:opacity .15s,color .15s}.mb .golink:hover .gocheck,.mb .gocheck:focus-visible{opacity:1}.mb .gocheck:hover{color:var(--text-strong)}
.mb .go.hatched{transform:rotate(-4deg)}
.mb .go .hatchsvg .eggp{fill:#FFE2C4;stroke:#F0B987;stroke-width:1.2}.mb .go .hatchsvg .shine{fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;opacity:.7}
.mb .go .hatchsvg .hs-cap{transform-box:view-box;transform-origin:13px 54px;transform:rotate(-62deg);animation:albaHatchTop .7s cubic-bezier(.3,1.3,.5,1) .1s both}
@keyframes albaHatchTop{0%{transform:rotate(0deg)}100%{transform:rotate(-62deg)}}
.mb .go .hatchsvg .hs-chick{transform-box:fill-box;transform-origin:50% 100%;animation:albaChickUp .6s cubic-bezier(.3,1.4,.5,1) .25s both,albaChickBob 2.6s ease-in-out 1s infinite}
@keyframes albaChickUp{0%{translate:0 14px}100%{translate:0 0}}
@keyframes albaChickBob{0%,100%{translate:0 0}50%{translate:0 -1.4px}}
@keyframes albaChickBob{0%,100%{translate:0 0}50%{translate:0 -1.6px}}
.mb .go .burst{position:absolute;inset:0;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 8px 12px rgba(0,0,0,.4))}.mb .go .eggp{fill:#FFE2C4;stroke:#F0B987;stroke-width:1.2}.mb .go .shine{fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;opacity:.7}
.mb .go span{position:absolute;left:0;right:0;top:48px;display:block;color:#5a2d0c;font-style:italic;font-weight:700;font-size:19px;line-height:1.08;text-align:center}
.mb .gocard{position:absolute;left:calc(100% + 26px);top:-28px;width:310px;max-width:calc(100vw - 40px);padding:14px 16px;border-radius:14px;background:var(--card);border:1px solid var(--border);box-shadow:0 18px 44px rgba(0,0,0,.5);opacity:0;transform:translateY(6px);pointer-events:none;transition:opacity .16s,transform .22s;z-index:30;text-align:left}
.mb .golink:hover .gocard{opacity:1;transform:none}
.mb .gocard b{display:flex;align-items:center;gap:8px;font-weight:500;font-size:15px;color:var(--text-strong);margin-bottom:8px}
.mb .gocard i{display:block;font-size:13px;line-height:1.5;color:var(--muted)}
.mb .itemchat{display:inline-grid;place-items:center;vertical-align:-3px;margin-left:6px;border:0;background:none;color:var(--muted);cursor:pointer;padding:2px;border-radius:6px;opacity:0;transition:opacity .15s,color .15s,background .15s}
.mb .todo:hover .itemchat,.mb .upd:hover .itemchat,.mb .itemchat:focus-visible{opacity:1}
.mb .itemchat:hover{color:var(--text-strong);background:var(--bg-elevated)}
.mb .updfoot{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.mb .updfoot .tagrow{margin:0}
.mb .votes{display:inline-flex;gap:2px;margin-left:auto;opacity:0;transition:opacity .15s}
.mb .upd:hover .votes,.mb .votes:focus-within,.mb .votes.set{opacity:1}
.mb .vote{display:grid;place-items:center;width:26px;height:26px;border:0;background:none;color:var(--muted);border-radius:7px;cursor:pointer;transition:color .15s,background .15s}
.mb .vote:hover{color:var(--text-strong);background:var(--bg-elevated)}
.mb .vote.on{color:var(--accent)}.mb .vote.down.on{color:#f87171}
.mb .push h3,.mb .todo h3,.mb .upd h3{font-family:var(--font-body,inherit);font-size:17px;font-weight:500;color:var(--text-strong);margin:0}
.mb .push p,.mb .todo p,.mb .upd p{color:var(--muted);font-size:15px;line-height:1.7;margin:8px 0 0}
.mb .sect{margin-bottom:64px}
.mb .todo{display:flex;gap:18px;margin:0 -14px 34px;padding:10px 14px;border-radius:14px;transition:background .15s}
.mb .todo:hover{background:var(--bg-elevated)}
.mb .circle{width:24px;height:24px;border-radius:50%;border:1.5px solid var(--border-hover);background:transparent;flex:none;margin-top:2px;cursor:pointer;display:grid;place-items:center;color:var(--accent-fg)}
.mb .circle.on{background:var(--accent);border-color:var(--accent)}
.mb .todo.done h3{text-decoration:line-through;color:var(--muted)}
.mb .src{display:inline-grid;place-items:center;vertical-align:-3px;margin-left:8px;border-radius:6px;padding:2px;cursor:pointer;text-decoration:none;transition:transform .15s,background .15s}
.mb a.src:hover{transform:scale(1.18);background:var(--bg-elevated)}
.mb .upd{display:flex;gap:18px;margin:0 -14px 34px;padding:10px 14px;border-radius:14px;transition:background .15s}
.mb .upd:hover{background:var(--bg-elevated)}
.mb .upd .n{color:var(--muted-strong);font-size:13px;width:26px;flex:none;padding-top:3px}
.mb .upd h3 em,.mb .todo h3 em{color:var(--muted);font-weight:400;font-style:italic;margin-left:8px;font-size:15px}.mb h3 em.hot{color:var(--accent);font-weight:600}
.mb .foot{height:18px;margin:auto 0 0;flex:none;text-align:right;color:var(--muted);font-size:12px;line-height:18px;letter-spacing:.01em;display:flex;flex-wrap:nowrap;white-space:nowrap;overflow:hidden;gap:0 9px;justify-content:flex-end;align-items:center;opacity:.72;transition:opacity .2s;pointer-events:none}
.mb .foot span.s{display:inline-flex;align-items:center;gap:5px;color:var(--muted)}
.mb .foot span.s svg{opacity:.85}
.mb .foot.hide{opacity:0}
.mb .page{padding-bottom:84px}
.mb .page>h1{margin:10px 0 20px;line-height:1.1}
.mb .warn{margin-top:18px;text-align:center;color:var(--muted);font-size:13px}
.mb .blank{padding:40px;text-align:center;color:var(--muted)}
.mb .tagrow{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.mb .itag{display:inline-flex;align-items:center;gap:6px;font-family:var(--font-body,inherit);font-size:11px;font-weight:600;padding:3px 9px;border-radius:99px;background:var(--bg-elevated);color:var(--text)}
.mb .itag i{width:7px;height:7px;border-radius:50%;display:block}
.mb .itag.acc{font-weight:400;color:var(--muted);background:transparent;border:1px solid var(--border)}
.mb .filter{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 26px;font-family:var(--font-body,inherit)}
.mb .age{font-family:var(--font-body,inherit);font-size:11px;color:var(--muted);margin-left:8px;font-weight:400}
.mb .age.late{color:var(--danger,#ef4444);font-weight:600}
.mb .rowbtns{display:flex;gap:10px;margin-top:8px;font-family:var(--font-body,inherit)}
.mb .lnk{background:none;border:0;padding:0;color:var(--muted);font-size:12px;cursor:pointer;text-decoration:underline;display:inline-flex;align-items:center;gap:5px}
.mb .lnk svg{flex:none}
.mb .lnk:hover{color:var(--text-strong)}
.mb .parked{opacity:.65}
.mb .fold summary{cursor:pointer;color:var(--muted);font-family:var(--font-body,inherit);font-size:13px;margin:6px 0 18px}
.mb .ichip{position:relative;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;border:1px solid var(--border);background:var(--card);color:var(--text);cursor:pointer;transition:all .12s;padding:0}
.mb .ichip:hover{border-color:var(--border-hover)}
.mb .ichip.on{color:#fff;border-color:transparent;box-shadow:0 4px 14px rgba(0,0,0,.25)}
.mb .picker{display:flex;flex-wrap:wrap;gap:6px;margin:-12px 0 22px;padding:10px;background:var(--card);border:1px solid var(--border);border-radius:12px;width:fit-content;max-width:100%}
.mb .panel .sep{width:1px;align-self:stretch;background:var(--border)}
.mb .panel .lbl{font-size:12px;color:var(--muted)}
.mb .dock{position:absolute;left:50%;bottom:36px;transform:translateX(-50%);z-index:20;display:flex;align-items:center;gap:6px;padding:6px;border-radius:18px;
  background:color-mix(in srgb,var(--bg-elevated) 86%,transparent);backdrop-filter:blur(14px);border:1px solid var(--border-strong,var(--border));box-shadow:0 10px 34px rgba(0,0,0,.4)}
.mb .dock .ichip.side{margin:0 8px;border:1px solid var(--border-strong,var(--border));
  box-shadow:inset 0 2px 4px rgba(0,0,0,.38),inset 0 -1px 0 rgba(255,255,255,.05)}
.mb .dock .ichip.side:hover{border-color:var(--border-hover)}
.mb .dock .ichip.side.on{border-color:transparent;box-shadow:inset 0 2px 4px rgba(0,0,0,.3),inset 0 -1px 0 rgba(255,255,255,.14)}
.mb .dock .ichip{--c:var(--accent);transition:transform .22s cubic-bezier(.2,1.4,.4,1),box-shadow .25s,border-color .25s,background .28s,color .28s}
.mb .dock .ichip:hover{transform:translateY(-4px) scale(1.1);box-shadow:0 10px 22px color-mix(in srgb,var(--c) 45%,transparent),0 0 0 1px color-mix(in srgb,var(--c) 70%,transparent)}
.mb .dock .ichip[data-tip]::after{content:attr(data-tip);position:absolute;left:50%;top:calc(100% + 22px);z-index:30;transform:translate(-50%,-6px);opacity:0;pointer-events:none;white-space:nowrap;
  font-size:12px;font-weight:700;letter-spacing:.04em;line-height:1.2;
  background:linear-gradient(110deg,var(--c) 0%,#fff 45%,var(--c) 90%);background-size:240% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;
  transition:opacity .16s,transform .3s cubic-bezier(.2,1.2,.4,1)}
.mb .dock .ichip[data-tip]:hover::after{opacity:1;transform:translate(-50%,0);animation:albaShine 1.6s linear infinite}
@keyframes albaShine{from{background-position:0 0}to{background-position:-240% 0}}
@media (prefers-reduced-motion:reduce){.mb .dock .ichip,.mb .dock .ichip::after{transition:none!important;animation:none!important}}
.mb .dock.edit .ichip:not(.side):not([data-all]){cursor:grab;touch-action:none;user-select:none}
.mb .dock.dragging-any .ichip::after{display:none}
.mb .dock .addslot{display:flex;align-items:center;justify-content:center;flex:none;overflow:hidden;height:36px;width:0;line-height:0;margin-left:-6px;opacity:0;transform:scale(.5);pointer-events:none;transition:width .3s cubic-bezier(.2,.8,.2,1),margin-left .3s cubic-bezier(.2,.8,.2,1),opacity .22s,transform .3s cubic-bezier(.2,1.3,.4,1)}
.mb .dock.edit .addslot{width:36px;margin-left:0;opacity:1;transform:none;pointer-events:auto;overflow:visible}
.mb .dock .addslot .ichip{margin:0;flex:none}
.mb .dock .ichip.add{border:1.5px dashed var(--border-hover);color:var(--muted);background:transparent}
.mb .dock .ichip.add:hover,.mb .dock .ichip.add.on{color:var(--text-strong);border-color:var(--text-strong)}
@media (prefers-reduced-motion:reduce){.mb .dock .addslot{transition:none}}
.mb .dock .sep{width:1px;height:22px;background:var(--border);margin:0 2px}
.mb .dockpop{position:absolute;bottom:calc(100% + 10px);left:50%;transform:translateX(-50%);display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;width:max-content;max-width:min(560px,92vw);padding:10px 12px;border-radius:14px;
  background:var(--card);border:1px solid var(--border);box-shadow:0 14px 40px rgba(0,0,0,.45)}
.mb .dockpop .lbl{font-size:12px;color:var(--muted);width:100%;text-align:center}
.mb .dockpop .sep{width:100%;height:1px;background:var(--border)}
.mb .sw{width:22px;height:22px;border-radius:50%;border:2px solid transparent;cursor:pointer;padding:0;box-shadow:inset 0 0 0 1px rgba(255,255,255,.18)}
.mb .sw.on{border-color:var(--text-strong)}
.mb .swpick{position:relative;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;border:1.5px dashed var(--border-hover);color:var(--muted);cursor:pointer;overflow:hidden;transition:color .15s,border-color .15s}
.mb .swpick:hover{color:var(--text-strong);border-color:var(--text-strong)}
.mb .swpick.on{border:2px solid var(--text-strong);color:#fff}
.mb .swpick input{position:absolute;inset:-6px;width:calc(100% + 12px);height:calc(100% + 12px);opacity:0;cursor:pointer;border:0;padding:0}
.mb .pgroup{display:flex;flex-direction:column;gap:10px;min-width:0}
.mb .pgroup+.pgroup{padding-left:40px;border-left:1px solid var(--border)}
.mb .plabel{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.mb .plabel b{color:var(--text-strong);letter-spacing:.02em;text-transform:none;font-size:12px}
.mb .prow{display:flex;gap:8px;align-items:center}
.mb .prow .newspace{flex:1;min-width:0;width:auto}
.mb .colorsgrid{display:grid;grid-template-columns:repeat(6,24px);gap:10px;align-items:center}
.mb .pdel{display:inline-flex;align-items:center;gap:8px;background:none;border:1px solid var(--border);border-radius:10px;color:var(--muted);padding:7px 12px;font-size:12px;cursor:pointer;width:fit-content}
.mb .pdel:hover{color:var(--text-strong);border-color:var(--border-hover)}
.mb .phint{font-size:13px;color:var(--muted);line-height:1.5}
.mb .profiles{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 28px}
.mb .pcard{--c:var(--accent);position:relative;display:flex;align-items:center;gap:11px;padding:7px 12px 7px 7px;background:var(--card);border:1px solid var(--border);border-radius:14px;min-width:210px;transition:border-color .2s,box-shadow .2s}
.mb .pcard .ptile{width:38px;height:38px;border-radius:11px;border:0;display:grid;place-items:center;color:#fff;cursor:pointer;flex:none;transition:transform .18s cubic-bezier(.2,1.4,.4,1)}
.mb .pcard .ptile:hover{transform:scale(1.08)}
.mb .pcard .pname{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1}
.mb .pcard .pname b{font-size:13px;color:var(--text-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mb .pcard .pname span{font-size:11px;color:var(--muted)}
.mb .pcard.padd{border-style:dashed;background:transparent;min-width:230px}
.mb .pcard.padd .newspace{flex:1;min-width:0;width:auto;border:0;background:transparent;padding:6px 6px}
.mb .ppop{position:absolute;top:calc(100% + 8px);left:0;z-index:40;display:flex;gap:0;width:max-content;max-width:92vw;padding:16px;background:var(--card);border:1px solid var(--border);border-radius:14px;box-shadow:0 18px 48px rgba(0,0,0,.5);animation:albaIn .2s cubic-bezier(.2,.8,.2,1)}
.mb .ppop .iconsgrid{display:grid;grid-template-columns:repeat(6,40px);gap:8px}
.mb .ppop .colorsgrid{display:grid;grid-template-columns:repeat(6,24px);gap:10px;align-items:center}
.mb .mascot{position:absolute;left:28px;bottom:28px;z-index:21;width:58px;height:58px;border:0;background:none;padding:0;cursor:pointer;transition:transform .25s cubic-bezier(.2,1.4,.4,1)}
.mb .mascot:hover{transform:translateY(-4px) scale(1.07)}
.mb .mascot svg{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 8px 12px rgba(0,0,0,.35))}
.mb .mascot .hen{transform-origin:50% 90%;animation:albaBob 3.4s ease-in-out infinite}
@keyframes albaBob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-1.5px) rotate(-1.5deg)}}
.mb .mascot .eye{transform-box:fill-box;transform-origin:50% 50%;animation:albaBlink 4.6s infinite}
@keyframes albaHop{0%,100%{transform:translateY(0)}30%{transform:translateY(-9px)}55%{transform:translateY(0)}72%{transform:translateY(-4px)}}
.mb .mascot.hop{animation:albaHop .8s ease-out 1}
.mb .teaser{position:absolute;left:0;top:0;z-index:21;max-width:min(300px,calc(100% - 130px));text-align:left;border:1px solid var(--border);background:var(--card);color:var(--text-strong);border-radius:16px 16px 16px 4px;padding:10px 14px;font-size:13px;line-height:1.4;pointer-events:none;user-select:none;box-shadow:0 12px 34px rgba(0,0,0,.4);animation:albaIn .28s cubic-bezier(.2,.9,.3,1.2)}
@keyframes albaSpin{to{transform:rotate(360deg)}}
@keyframes albaChick{0%,100%{transform:translateY(0)}40%{transform:translateY(-4px)}60%{transform:translateY(0)}78%{transform:translateY(-2px)}}
@keyframes albaWob{0%,100%{transform:rotate(0)}8%{transform:rotate(-9deg)}16%{transform:rotate(9deg)}24%{transform:rotate(-7deg)}32%{transform:rotate(6deg)}40%{transform:rotate(0)}}
@keyframes albaTop{0%,42%{transform:translate(0,0) rotate(0);opacity:1}70%{transform:translate(-6px,-13px) rotate(-32deg);opacity:1}100%{transform:translate(-11px,-8px) rotate(-58deg);opacity:0}}
@keyframes albaRise{0%,42%{transform:translateY(9px) scale(.35);opacity:0}72%{transform:translateY(-3px) scale(1.05);opacity:1}100%{transform:translateY(0) scale(1);opacity:1}}
@keyframes albaEggWob{0%,86%,100%{transform:rotate(0)}90%{transform:rotate(-7deg)}94%{transform:rotate(6deg)}}
.mb .pin{position:sticky;top:0;z-index:14;margin:-28px -32px 18px;padding:26px 32px 12px;background:var(--bg);border-bottom:1px solid var(--border)}
.mb .pin .profiles{margin:12px 0 22px}
@media (max-height:520px){.mb .pin{position:static;border-bottom:0}}
.mb .card.spacecfg{position:relative;grid-column:span 2;display:grid;grid-template-columns:304px 1fr;grid-template-rows:34px 1fr;gap:10px 22px;align-items:stretch}
.mb .card.spacecfg>.head{grid-area:1/2;margin:0;gap:10px}.mb .card.spacecfg>.head .tile{width:34px;height:34px;flex:none;border-radius:10px}
.mb .card.spacecfg>.head .renamein{flex:1;min-width:0;height:34px;padding:0 10px;font-weight:700;font-size:14px}
.mb .card.spacecfg>.pgroup{margin:0;padding:0;border:0;display:flex}.mb .card.spacecfg>.pgroup:nth-child(2){grid-area:1/1/3/2;align-self:stretch;margin-bottom:46px}.mb .card.spacecfg>.pgroup:nth-child(3){grid-area:2/1;align-self:end;height:36px}
.mb .card.spacecfg .iconsgrid{flex:1;display:grid;grid-template-columns:repeat(9,1fr);grid-template-rows:repeat(4,minmax(0,1fr));gap:5px}
.mb .card.spacecfg .iconsgrid .ichip{width:100%;height:100%;min-height:0;border-radius:9px;padding:0}.mb .card.spacecfg .iconsgrid .ichip svg{width:16px;height:16px}
.mb .card.spacecfg .colorsgrid{flex:1;display:grid;grid-template-columns:repeat(17,1fr);grid-template-rows:repeat(2,15px);gap:6px 2px;align-items:center;justify-items:center}
.mb .card.spacecfg .colorsgrid .sw,.mb .card.spacecfg .colorsgrid .swpick{width:15px;height:15px}.mb .card.spacecfg .colorsgrid .swpick svg{width:9px;height:9px}
.mb .card.spacecfg>.focus{grid-area:2/2;display:flex;flex-direction:column;gap:6px;min-height:0;min-width:0}
.mb .focus .frow,.mb .card.about .frow{display:flex;align-items:center;gap:5px;flex-wrap:wrap}.mb .focus .flab,.mb .card.about .flab{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-right:3px}
.mb .card.about .fname{font-size:11px;color:var(--muted);font-weight:600}
.mb .focus .fchip{width:24px;height:24px;border-radius:7px;border:1px solid var(--border);background:var(--bg);display:grid;place-items:center;cursor:pointer;padding:0;position:relative}.mb .focus .fchip.on{border-color:var(--c);box-shadow:0 0 0 1px var(--c)}.mb .focus .fchip i{position:absolute;top:-3px;right:-3px;width:7px;height:7px;border-radius:50%;background:var(--c)}
.mb .focus .freset,.mb .card.about .freset{margin-left:auto;display:inline-flex;align-items:center;gap:4px;font-size:11px;border:0;background:none;color:var(--muted);cursor:pointer;padding:2px 4px;border-radius:6px}.mb .focus .freset:hover:not(:disabled),.mb .card.about .freset:hover:not(:disabled){color:var(--text-strong);background:var(--bg-elevated)}.mb .focus .freset:disabled,.mb .card.about .freset:disabled{opacity:.35;cursor:default}
.mb .focus textarea{flex:1;min-height:0;width:100%;box-sizing:border-box;resize:none;padding:7px 9px;border-radius:9px;border:1px solid var(--border-strong);background:var(--bg);color:var(--text-strong);font:inherit;font-size:12px;line-height:1.4;outline:none}.mb .focus textarea:focus{border-color:var(--accent)}
.mb .card.about{margin-bottom:14px;display:flex;flex-direction:column;gap:6px}
.mb .card.about small{color:var(--muted);font-size:11.5px;line-height:1.4}
.mb .card.about textarea{width:100%;box-sizing:border-box;resize:none;min-height:40px;padding:8px 10px;border-radius:9px;border:1px solid var(--border-strong);background:var(--bg);color:var(--text-strong);font:inherit;font-size:13px;line-height:1.4;outline:none}
.mb .card.about textarea:focus{border-color:var(--accent)}
.mb .card.spacecfg>.focus.vert{flex-direction:row;gap:10px;overflow:hidden}.mb .focus .fcol{flex:none;display:grid;grid-auto-flow:column;grid-template-rows:repeat(5,20px);gap:4px;padding:3px;align-content:start}.mb .focus .fcol .fchip{width:20px;height:20px;border-radius:6px}.mb .focus .fcol .fchip svg{width:12px;height:12px}.mb .focus .fcol .fchip i{width:6px;height:6px}.mb .focus .fmain{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;gap:6px}
.mb .focus small{color:var(--muted);font-size:11px}
@media (max-width:760px){.mb .card.spacecfg{grid-column:auto;grid-template-columns:1fr;grid-template-rows:auto}.mb .card.spacecfg>.head,.mb .card.spacecfg>.pgroup,.mb .card.spacecfg>.focus{grid-area:auto!important}.mb .focus textarea{min-height:90px}}
.mb .card.info{padding:0;border:0;background:none;box-shadow:none}.mb .card.info .banner{height:100%;box-sizing:border-box;grid-template-columns:1fr;align-content:center;gap:10px;padding:18px 20px}.mb .card.info .banner .bs{white-space:normal;display:block}.mb .card.info .banner .stats2{justify-self:start;flex-wrap:wrap}
.mb .linkform{display:flex;flex-direction:column;gap:8px;margin:2px 0 10px;padding:12px;border:1px solid var(--border);border-radius:12px;background:var(--bg)}.mb .linkform input{width:100%;box-sizing:border-box;padding:8px 10px;border-radius:9px;border:1px solid var(--border-strong);background:var(--card);color:var(--text-strong);font:inherit;font-size:13px;outline:none}.mb .linkform input:focus{border-color:var(--accent)}.mb .linkform .lf2{display:flex;gap:10px;align-items:center;justify-content:space-between}.mb .linkform small{color:var(--muted);font-size:11px;line-height:1.35}.mb .linkform em{color:#f87171;font-style:normal;font-size:12px}.mb .tag.st{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}.mb .tag.st i{width:7px;height:7px;border-radius:50%;background:var(--muted);flex:none}.mb .tag.st.ok i{background:#34d399;box-shadow:0 0 0 3px rgba(52,211,153,.18)}.mb .tag.st.ok{color:#34d399}.mb .tag.st.warn i{background:#fbbf24;box-shadow:0 0 0 3px rgba(251,191,36,.18)}.mb .tag.st.warn{color:#fbbf24}.mb .tag.st.bad i{background:#f87171;box-shadow:0 0 0 3px rgba(248,113,113,.18)}.mb .tag.st.bad{color:#f87171}.mb .tag.ok{color:#34d399;display:inline-flex;align-items:center;gap:3px}
.mb .loginhint{display:flex;gap:10px;align-items:center;justify-content:space-between;margin:6px 0;padding:8px 10px;border:1px solid var(--border);border-radius:10px;background:var(--bg-elevated);font-size:12px;color:var(--muted);line-height:1.35}.mb .loginhint .talk{flex:none;text-decoration:none;display:inline-flex;align-items:center}
.mb .linkform .cmd{display:block;padding:8px 10px;border-radius:9px;background:var(--card);border:1px solid var(--border);font:12px ui-monospace,Menlo,monospace;color:var(--text-strong);word-break:break-all;user-select:all}.mb .linkform a.lnk{color:var(--accent);font-size:12px}
.mb h1 .connall{display:inline-flex;align-items:center;gap:6px;margin-left:14px;vertical-align:middle;white-space:nowrap;font:inherit;font-family:var(--font-body,inherit);font-size:12px;font-weight:600;line-height:1;padding:7px 12px;border-radius:99px;border:1px solid var(--border-strong);background:var(--bg-elevated);color:var(--text-strong);cursor:pointer}.mb h1 .connall:hover{border-color:var(--accent);color:var(--accent)}
.mb .briefpop{position:absolute;bottom:26px;left:26px;z-index:40;width:min(360px,calc(100% - 52px));padding:14px 16px 12px;border-radius:14px;background:var(--card);border:1px solid var(--border-strong,var(--border));box-shadow:0 22px 60px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.03);animation:albaToast .45s cubic-bezier(.2,1.1,.3,1) both;overflow:hidden}
.mb .briefpop:before{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,#f59e0b,#ef4444 55%,#8b5cf6)}
.mb .bp-head{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:12px}.mb .bp-head b{color:var(--text-strong);font-size:13px}.mb .bp-head span{margin-left:auto;margin-right:22px;white-space:nowrap}
.mb .bp-x{position:absolute;top:10px;right:10px;width:24px;height:24px;border:0;border-radius:8px;background:transparent;color:var(--muted);font-size:18px;line-height:1;cursor:pointer}.mb .bp-x:hover{background:var(--bg-elevated);color:var(--text-strong)}
.mb .bp-title{margin:10px 0 8px;font-family:var(--font-serif,Georgia,serif);font-size:18px;line-height:1.25;color:var(--text-strong)}
.mb .bp-list{list-style:none;margin:0;padding:0;display:grid;gap:6px}.mb .bp-chips{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}.mb .bp-chips span{font-size:11.5px;color:var(--muted);padding:3px 9px;border-radius:99px;background:var(--bg-elevated)}.mb .bp-chips b{color:var(--text-strong)}
.mb .bp-list li{display:flex;gap:10px;align-items:flex-start;font-size:13px;color:var(--text);line-height:1.35}.mb .bp-list i{flex:none;width:24px;height:24px;border-radius:8px;display:grid;place-items:center}.mb .bp-list em{display:inline-flex;align-items:center;gap:5px;margin-left:8px;font-style:normal;font-size:11px;color:var(--muted)}.mb .bp-list s{width:7px;height:7px;border-radius:50%;display:inline-block}
.mb .bp-more{margin-top:6px;font-size:12px;color:var(--muted)}
.mb .bp-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:12px}.mb .bp-actions .ghost{padding:7px 12px;border-radius:10px;border:0;background:transparent;color:var(--muted);font:inherit;font-size:13px;cursor:pointer}.mb .bp-actions .ghost:hover{color:var(--text-strong);background:var(--bg-elevated)}.mb .bp-actions .talk{padding:7px 14px;border-radius:10px;border:0;background:var(--accent);color:var(--accent-fg,#04251b);font:inherit;font-size:13px;font-weight:700;cursor:pointer}.mb .bp-actions .talk:hover{filter:brightness(1.08)}
.mb .bp-bar{position:absolute;left:0;right:0;bottom:0;height:3px;background:var(--bg-elevated)}.mb .bp-bar i{display:block;height:100%;width:100%;background:var(--accent);transform-origin:left;animation:albaToastBar 40s linear forwards}
@keyframes albaToast{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:none}}
@keyframes albaToastBar{to{transform:scaleX(0)}}
@media (prefers-reduced-motion:reduce){.mb .briefpop{animation:none}.mb .bp-bar i{animation:none}}
.mb .conn{width:auto;padding:0 9px;gap:4px;display:inline-flex;align-items:center;font-size:11px;font-weight:600;margin-left:auto;margin-right:6px;border:1px solid var(--border-strong);color:var(--muted);border-radius:8px}.mb .conn:hover{color:var(--text-strong);border-color:var(--accent)}
.mb .renamein{width:100%;box-sizing:border-box;padding:7px 10px;border-radius:9px;border:1px solid var(--border-strong);background:var(--bg);color:var(--text-strong);font:inherit;font-size:13px;outline:none}.mb .renamein:focus{border-color:var(--accent)}
.mb .egg{position:absolute;left:21px;bottom:31px;z-index:20;width:14px;height:17px;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;background:#FFF4DC;border:1px solid #F4C27A;display:grid;place-items:center;box-shadow:0 2px 5px rgba(0,0,0,.35);transform-origin:50% 100%;animation:albaEggWob 6s ease-in-out infinite}
.mb .egg b{font-size:8.5px;font-weight:800;color:#7C4A03;line-height:1}
.mb .hatch{position:absolute;left:18px;bottom:30px;z-index:20;width:20px;height:24px;overflow:visible;transform-origin:50% 100%;animation:albaWob 2.6s ease-in-out 1}
.mb .hatch .htop{transform-origin:15px 20px;animation:albaTop 2.6s ease-out forwards}
.mb .hatch .hchick{transform-origin:15px 30px;animation:albaRise 2.6s ease-out forwards}
.mb .chickwrap{position:absolute;left:0;top:0;width:16px;height:16px;z-index:20;pointer-events:none;will-change:translate}
.mb .chickwrap .chick{width:16px;height:16px;overflow:visible;animation:albaChick 2.2s ease-in-out infinite}
.mb .chickmore{position:absolute;left:150px;bottom:31px;font-size:11px;color:var(--muted)}
.mb .mascot.roaming{scale:.8}
@keyframes albaPeck{0%,100%{transform:rotate(0)}45%{transform:rotate(34deg) translateY(2px)}}
@keyframes albaLook{0%,100%{transform:rotate(0)}25%{transform:rotate(-12deg)}60%{transform:rotate(9deg)}}
@keyframes albaFlap{0%,100%{transform:rotate(0)}50%{transform:rotate(-46deg)}}
@keyframes albaScratch{0%,100%{transform:rotate(0)}50%{transform:rotate(-38deg)}}
@keyframes albaStep{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(16deg)}}
@keyframes albaZ{0%{opacity:0;transform:translate(0,4px)}40%{opacity:1}100%{opacity:0;transform:translate(5px,-9px)}}
.mb .mascot .henhead,.mb .mascot .henwing,.mb .mascot .legfront,.mb .mascot .legback{transform-box:view-box}
.mb .mascot .henhead{transform-origin:36px 33px}
.mb .mascot .beakU,.mb .mascot .beakL{transform-box:view-box}.mb .mascot .beakL{transform-origin:52px 24px}.mb .mascot .beakU{transform-origin:52px 21px}
@keyframes albaMouthL{0%,100%{rotate:0deg}18%,78%{rotate:38deg}}
@keyframes albaMouthU{0%,100%{rotate:0deg}18%,78%{rotate:-12deg}}
.mb .mascot.act-gulp .beakL{animation:albaMouthL 1.25s ease-in-out 1}.mb .mascot.act-gulp .beakU{animation:albaMouthU 1.25s ease-in-out 1}
.mb .mascot.act-pull .beakL{rotate:6deg}
.mb .mascot .hen,.mb .mascot .henhead,.mb .mascot .legfront,.mb .mascot .legback{will-change:translate,rotate}
.mb .mascot .henwing{transform-origin:33px 37px}
.mb .mascot .legfront{transform-origin:36px 51px}
.mb .mascot .legback{transform-origin:27px 51px}
.mb .mascot .zz{opacity:0}
.mb .mascot.act-peck .henhead{animation:albaPeck .58s ease-in-out 3}
.mb .mascot.act-look .henhead{animation:albaLook 2.2s ease-in-out 1}
.mb .mascot.act-flap .henwing{animation:albaFlap .28s ease-in-out 5}
.mb .mascot.act-flap .hen{translate:0 -2px}
.mb .mascot.act-scratch .legfront{animation:albaScratch .32s ease-in-out 4}
.mb .mascot.act-nap .hen{translate:0 3px;scale:1 .94}
.mb .mascot.act-nap .eye{animation:none;transform:scaleY(.12)}
.mb .mascot.act-nap .zz{animation:albaZ 2s ease-in-out infinite}
.mb .mascot.act-dizzy .hen{animation:albaDizzyBody .9s ease-in-out 2}
.mb .mascot.act-dizzy .henhead{animation:albaDizzyHead .35s ease-in-out 5}
.mb .mascot.act-dizzy .eye{animation:albaDizzyEye .3s ease-in-out infinite}
@keyframes albaDizzyBody{0%,100%{rotate:0deg}25%{rotate:-8deg}75%{rotate:8deg}}
@keyframes albaDizzyHead{0%,100%{translate:0 0}50%{translate:2.4px -1px}}
@keyframes albaDizzyEye{0%,100%{transform:scaleY(1) translateX(0)}50%{transform:scaleY(.5) translateX(.6px)}}
@keyframes albaFlapRun{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(-44deg)}}
@keyframes albaFlapFast{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(-66deg)}}
@keyframes albaLand{0%{translate:0 -6px}55%{translate:0 2px;scale:1 .94}100%{translate:0 0}}
@keyframes albaGulp{0%,100%{transform:rotate(0)}25%{transform:rotate(-26deg) translateY(-1.5px)}55%{transform:rotate(-26deg) translateY(-1.5px)}85%{transform:rotate(4deg)}}
@keyframes albaBulge{0%{opacity:0;transform:translate(0,0) scale(.6)}25%{opacity:1;transform:translate(0,0) scale(1.15)}100%{opacity:0;transform:translate(-9px,13px) scale(.7)}}
@keyframes albaDance{0%,100%{translate:0 0;rotate:0}20%{translate:0 -7px;rotate:-9deg}40%{translate:0 0;rotate:0}60%{translate:0 -7px;rotate:9deg}80%{translate:0 0;rotate:0}}
@keyframes albaWormUp{0%{translate:0 44px}65%{translate:0 25px}100%{translate:0 28px}}
/* tirato dal becco si allunga come un elastico (la coda resta nella terra), poi schizza fuori e rimbalza */
@keyframes albaWormPull{0%{translate:0 28px;scale:1 1}30%{translate:0 27px;scale:.86 1.3}58%{translate:0 24px;scale:.78 1.52}74%{translate:0 11px;scale:1.12 .84}88%{translate:0 14px;scale:.96 1.08}100%{translate:0 13px;scale:1 1}}
@keyframes albaWormSway{0%,100%{rotate:-5deg}50%{rotate:6deg}}
@keyframes albaWormDangle{0%{rotate:-11deg;scale:1 1.1}25%{scale:1 .95}50%{rotate:8deg;scale:1 1.07}75%{scale:1 .97}100%{rotate:-11deg;scale:1 1.1}}
/* risucchiato come uno spaghetto: resta attaccato al becco e si accorcia, con la coda che dà gli ultimi colpi */
@keyframes albaSwallow{0%{rotate:-8deg;scale:1 1;opacity:1}14%{rotate:6deg;scale:.9 1.14;opacity:1}34%{rotate:-9deg;scale:1 .78;opacity:1}54%{rotate:7deg;scale:1.02 .52;opacity:1}74%{rotate:-6deg;scale:1.06 .28;opacity:1}92%{rotate:3deg;scale:1.1 .08;opacity:1}100%{rotate:0deg;scale:1.1 0;opacity:0}}
@keyframes albaSeg{0%,100%{translate:calc(var(--amp,1.5px) * -1) 0}50%{translate:var(--amp,1.5px) 0}}
@keyframes albaPull{0%{transform:rotate(0) translateY(0)}100%{transform:rotate(-12deg) translateY(-5px)}}
.mb .mascot.act-pull .henhead{animation:albaPull .6s ease-out both}
.mb .worm{position:absolute;left:0;top:0;width:40px;height:56px;z-index:19;pointer-events:none}
.mb .worm[data-state=carry]{z-index:22}.mb .worm[data-state=swallow]{z-index:20}
.mb .worm .wormclip{position:absolute;left:13px;top:0;width:14px;height:49px;overflow:hidden}
.mb .worm[data-state=carry] .wormclip{overflow:visible;height:40px}
.mb .worm[data-state=swallow] .wormclip{overflow:visible;height:40px}
.mb .worm .wormbody{position:absolute;left:0;top:0;width:14px;height:32px;display:block;translate:0 28px;transform-origin:50% 55%;animation:albaWormUp .9s cubic-bezier(.2,1,.4,1) .25s both,albaWormSway 1.7s ease-in-out 1.2s infinite}
.mb .worm[data-state=pull] .wormbody{transform-origin:50% 100%;animation:albaWormPull .66s cubic-bezier(.3,0,.3,1) both}
.mb .worm[data-state=carry] .wormbody{translate:0 0;transform-origin:50% 0;animation:albaWormDangle 1.05s ease-in-out infinite}
.mb .worm[data-state=swallow] .wormbody{translate:0 0;transform-origin:50% 0;animation:albaSwallow 1.2s cubic-bezier(.5,0,.6,1) .12s both}
.mb .worm .seg{animation:albaSeg 1.1s ease-in-out infinite;animation-delay:calc(var(--i) * -.13s)}
.mb .worm .wormhead{animation-name:albaSeg}
/* tirato fuori si tende dritto; appeso al becco penzola molle (la coda oscilla più della testa, tutti insieme: una curva, non uno zigzag); inghiottito va giù dritto */
.mb .worm[data-state=pull] .seg{animation:none;translate:0 0}
.mb .worm[data-state=carry] .seg{--amp:calc((9 - var(--i)) * .3px);animation-duration:1.05s;animation-delay:calc(var(--i) * -.06s)}
.mb .worm[data-state=swallow] .seg{--amp:calc((9 - var(--i)) * .36px);animation-duration:.4s;animation-delay:calc(var(--i) * -.045s)}
.mb .worm[data-face="-1"] .wormclip{scale:-1 1}
.mb .albabug{position:absolute;left:0;top:0;width:24px;height:24px;z-index:24;pointer-events:none;display:grid;place-items:center;animation:albaFadeIn .5s ease-out both}
.mb .albabug svg{overflow:visible;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}
.mb .albabug .wing{animation:albaWing .09s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}
.mb .albabug .bwing{transform-box:view-box;transform-origin:12px 12px;animation:albaWingB .15s ease-in-out infinite alternate}
/* posata tiene le ali aperte e ogni tanto le chiude piano, come fanno le farfalle ferme */
.mb .albabug[data-state=perch] .bwing{animation:albaWingRest 2.4s ease-in-out infinite}.mb .albabug[data-state=perch] .wing{animation:none}
@keyframes albaWingRest{0%,55%,100%{scale:1 1}78%{scale:.34 1}}
@keyframes albaWing{0%{scale:1 1}100%{scale:.7 .35}}
@keyframes albaWingB{0%{scale:1 1}100%{scale:.3 1}}
@keyframes albaFadeIn{from{opacity:0}to{opacity:1}}
/* cambio di pagina o di filtro: il contenuto entra con una dissolvenza e un leggero scorrimento, senza salti */
.mb .pageswap{display:flex;flex-direction:column;flex:1 0 auto;min-width:0;animation:albaSwap .38s cubic-bezier(.22,.8,.24,1) both}
.mb .cols.swap{animation:albaSwap .34s cubic-bezier(.22,.8,.24,1) both}
@keyframes albaSwap{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.mb .pageswap,.mb .cols.swap{animation:none}}
.mb .snail{position:absolute;left:0;top:0;width:34px;height:22px;z-index:18;pointer-events:none;transition:opacity .7s ease-out;animation:albaFadeIn .9s ease-out both;--st:0}
.mb .snail svg{overflow:visible;display:block}
.mb .snail[data-state=bye]{opacity:0}
/* avanza a impulsi: il piede si allunga in avanti, la testa lo segue, il guscio dondola appena */
.mb .snail .sfoot{transform-box:fill-box;transform-origin:8% 60%;transform:scaleX(calc(1 + var(--st) * .12))}
.mb .snail .stent{transform-box:fill-box;transform-origin:30% 100%;translate:calc(var(--st) * 3.4px) 0;transition:scale .28s ease-out;animation:albaTent 2.6s ease-in-out infinite}
.mb .snail .sshell{translate:calc(var(--st) * .9px) calc(var(--st) * -.5px);rotate:calc(var(--st) * -2deg);transform-box:fill-box;transform-origin:50% 90%}
.mb .snail[data-state=look] .stent{animation-duration:1.1s}
.mb .snail[data-state=shy] .stent{scale:1 .2;animation:none}
.mb .snail[data-state=talk] .stent{animation-duration:.7s}
@keyframes albaTent{0%,100%{rotate:-5deg}50%{rotate:6deg}}
.mb .slimes{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:17}
.mb .slime{position:absolute;left:0;top:0;width:9px;height:2.5px;border-radius:2px;background:linear-gradient(90deg,rgba(210,235,255,0),rgba(210,235,255,.34),rgba(210,235,255,0));animation:albaSlime 18s linear forwards}
@keyframes albaSlime{0%{opacity:0}4%{opacity:1}60%{opacity:.7}100%{opacity:0}}
.mb .snailteaser{z-index:21}
.mb .albareact{position:absolute;left:0;top:0;width:40px;height:40px;z-index:23;pointer-events:none;opacity:0;display:flex;gap:2px;align-items:flex-end;justify-content:center}
.mb .albareact[data-state=on]{animation:albaReactIn 1.5s ease-out both}
.mb .albareact i{font-style:normal;font-size:13px;color:#F472B6;animation:albaReactFloat 1.5s ease-out both}
.mb .albareact i:nth-child(1){animation-delay:0s;color:#F472B6}
.mb .albareact i:nth-child(2){animation-delay:.12s;color:#FDE047;font-size:11px}
.mb .albareact i:nth-child(3){animation-delay:.24s;color:#F9A8D4}
@keyframes albaReactIn{0%,85%{opacity:1}100%{opacity:0}}
@keyframes albaReactFloat{0%{translate:0 6px;opacity:0;scale:.4}20%{opacity:1;scale:1}100%{translate:0 -26px;opacity:0;scale:.8}}
.mb .wormspot{position:absolute;left:0;top:0;width:40px;height:56px;z-index:20;pointer-events:none}
.mb .wormspot .mound{position:absolute;left:0;top:42px;width:40px;height:14px;transform-origin:50% 100%;animation:albaMound .35s cubic-bezier(.2,1.4,.4,1) both}
.mb .wormspot[data-state=out] .mound{animation:albaMoundOut 1.1s ease-in .1s both}
.mb .wormspot .crumb{position:absolute;left:18px;top:46px;width:4px;height:4px;border-radius:50%;background:#8B5E34;opacity:0;animation:albaCrumb .7s ease-out .22s both}
@keyframes albaMound{0%{transform:scale(.2)}100%{transform:scale(1)}}
@keyframes albaMoundOut{0%{transform:scale(1);opacity:1}100%{transform:scale(.45);opacity:0}}
@keyframes albaCrumb{0%{opacity:1;transform:translate(0,0)}70%{opacity:1}100%{opacity:0;transform:translate(var(--dx),var(--dy))}}
.mb .mascot .bulge{opacity:0}
.mb .mascot.act-gulp .henhead{animation:albaGulp 1.15s ease-in-out 1}
.mb .mascot.act-gulp .bulge{animation:albaBulge 1s ease-in .35s 1 both}
.mb .mascot{touch-action:none}.mb .mascot.dragging{cursor:grabbing}
@keyframes albaStruggle{0%,100%{rotate:-8deg;translate:0 -2px}50%{rotate:8deg;translate:0 -5px}}
@keyframes albaKick{0%,100%{rotate:-28deg}50%{rotate:28deg}}
@keyframes albaShake{0%,100%{rotate:-7deg}50%{rotate:7deg}}
.mb .mascot.act-struggle .hen{animation:albaStruggle .2s ease-in-out infinite}
.mb .mascot.act-struggle .henwing{animation:albaFlapFast .09s ease-in-out infinite}
.mb .mascot.act-struggle .legfront{animation:albaKick .17s ease-in-out infinite}
.mb .mascot.act-struggle .legback{animation:albaKick .17s ease-in-out infinite reverse}
.mb .mascot.act-struggle .henhead{animation:albaShake .15s ease-in-out infinite}
.mb .mascot.act-dance .hen{animation:albaDance .55s ease-in-out 4}
.mb .mascot.act-peck1 .henhead{animation:albaPeck .5s ease-in-out 1}
.mb .mascot.act-look1 .henhead{animation:albaLook 1s ease-in-out 1}
.mb .mascot.act-run .henwing{animation:albaFlapRun .16s ease-in-out infinite}
.mb .mascot.act-fly .henwing{animation:albaFlapFast .14s ease-in-out infinite}
.mb .mascot.act-fly .hen{translate:0 -3px;rotate:-6deg}
.mb .mascot.act-fly .legfront,.mb .mascot.act-fly .legback{rotate:38deg}
.mb .mascot.act-land .hen{animation:albaLand .5s ease-out 1}
.mb .wormspot[data-state=out] .mound{animation:albaMoundOut .9s ease-in .1s both}
@keyframes albaBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}
.mb .bubble{position:absolute;left:0;top:0;z-index:22;width:340px;max-width:calc(100% - 56px);padding:16px;border-radius:18px;background:var(--card);border:1px solid var(--border);box-shadow:0 18px 52px rgba(0,0,0,.5);animation:albaIn .22s cubic-bezier(.2,.8,.2,1)}
.mb .bubble.chat{width:420px}
.mb .bubble.below:after{bottom:auto;top:-7px;border:0;border-left:1px solid var(--border);border-top:1px solid var(--border)}
.mb .bubble .chatbox{height:340px;margin-top:6px;border:1px solid var(--border);border-radius:12px;overflow:hidden;display:flex;flex-direction:column;background:var(--bg-elevated)}
.mb .bubble .chatbox>*{min-height:0;flex:1}
.mb .bubble:after{pointer-events:none;content:"";position:absolute;left:var(--tail,22px);bottom:-7px;width:14px;height:14px;background:var(--card);border-right:1px solid var(--border);border-bottom:1px solid var(--border);transform:rotate(45deg)}
.mb .bubble .bhead{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 10px}
.mb .bubble h4{margin:0;font-size:14px;color:var(--text-strong);font-weight:600}
.mb .bubble .talk{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--border);background:var(--bg-elevated);color:var(--text-strong);border-radius:99px;padding:5px 11px;font-size:12px;cursor:pointer;white-space:nowrap}
.mb .bubble .talk:hover{border-color:var(--accent);color:var(--accent)}
.mb .bubble .msgs{max-height:230px;min-height:44px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;margin:0 0 10px;padding-right:2px}
.mb .bubble .msg{max-width:88%;padding:8px 12px;border-radius:14px;font-size:13px;line-height:1.45;animation:albaIn .18s ease-out}
.mb .bubble .msg.me{align-self:flex-end;background:var(--accent);color:var(--accent-fg);border-bottom-right-radius:4px}
.mb .bubble .msg.al{align-self:flex-start;background:var(--bg-elevated);color:var(--text-strong);border-bottom-left-radius:4px}
.mb .bubble .rin{display:flex;gap:8px}
.mb .bubble .rin input{flex:1;min-width:0;background:var(--bg-elevated);color:var(--text-strong);border:1px solid var(--border);border-radius:10px;padding:9px 12px;font-size:13px;outline:none}
.mb .bubble .rin input:focus{border-color:var(--accent)}
.mb .bubble .whens{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0;align-items:center}
.mb .bubble .when{border:1px solid var(--border);background:transparent;color:var(--muted);border-radius:99px;padding:5px 11px;font-size:12px;cursor:pointer}
.mb .bubble .when.on{background:var(--accent);color:var(--accent-fg);border-color:transparent;font-weight:600}
.mb .bubble input[type=date]{background:var(--bg-elevated);color:var(--text);border:1px solid var(--border);border-radius:99px;padding:4px 10px;font-size:12px;color-scheme:dark light}
.mb .bubble .ok{margin:10px 0 0;font-size:12px;color:var(--accent)}
.mb .bubble .plist{margin:14px 0 0;padding:12px 0 0;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:8px;max-height:180px;overflow:auto}
.mb .bubble .plist b{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);font-weight:700}
.mb .bubble .pitem{display:flex;gap:8px;align-items:flex-start;font-size:13px;color:var(--text)}
.mb .bubble .pitem span{flex:1}
.mb .bubble .pitem em{display:block;font-style:normal;font-size:11px;color:var(--muted)}
.mb .remind{margin-bottom:56px;padding:18px 20px;border-radius:16px;border:1px solid color-mix(in srgb,var(--accent) 45%,var(--border));background:color-mix(in srgb,var(--accent) 9%,transparent)}
.mb .remind .sec{margin-bottom:12px}
.mb .remind .ritem{display:flex;gap:12px;align-items:flex-start;font-size:16px;color:var(--text-strong);line-height:1.5;margin:8px 0}
.mb .remind .ritem svg{color:var(--accent);flex:none;margin-top:5px}
.mb .remind .ritem small{display:block;font-size:12px;color:var(--muted)}
@media (prefers-reduced-motion:reduce){.mb .mascot *,.mb .worm *,.mb .snail *,.mb .albabug,.mb .albabug *,.mb .albareact,.mb .albareact *{animation:none!important}.mb .egg,.mb .chickwrap .chick,.mb .hatch,.mb .hatch *{animation:none}.mb .mascot .hatch .htop{opacity:0}.mb .mascot .hen,.mb .mascot .eye,.mb .mascot.hop,.mb .teaser{animation:none}}
@media (max-width:760px){.mb .vside{display:none}.mb .paper{padding:0}}
.mb .card.spacecfg>.pgroup:nth-child(2){position:relative}
.mb .iconpop{position:absolute;inset:-6px -6px -6px -6px;z-index:25;display:flex;flex-direction:column;gap:6px;padding:8px;border-radius:12px;background:var(--card);border:1px solid var(--border-strong);box-shadow:0 18px 44px rgba(0,0,0,.55)}
.mb .iconpop .ipt{display:flex;gap:8px;align-items:center}.mb .iconpop input{flex:1;min-width:0;box-sizing:border-box;padding:6px 10px;border-radius:9px;border:1px solid var(--border-strong);background:var(--bg);color:var(--text-strong);font:inherit;font-size:12px;outline:none}.mb .iconpop input:focus{border-color:var(--accent)}
.mb .iconpop .ipg{flex:1;min-height:0;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,30px);justify-content:space-between;gap:5px 4px;align-content:start}
.mb .iconpop .ipg button{height:30px;border-radius:9px;border:1px solid var(--border);background:var(--bg);color:var(--text);display:grid;place-items:center;cursor:pointer;padding:0}.mb .iconpop .ipg button:hover{background:var(--bg-elevated);color:var(--text-strong)}.mb .iconpop .ipg button.on{color:#fff;border-color:transparent}
.mb .card.spacecfg .iconsgrid .ichip.more{border-style:dashed;color:var(--muted)}
.mb .collapseapp{font-size:16px;line-height:1}
.mb .unusedrow{justify-self:start;align-self:start;display:grid;grid-auto-flow:column;grid-template-rows:repeat(4,42px);gap:8px}
.mb .unusedchip{width:42px;height:42px;border-radius:12px;border:1px dashed var(--border-strong);background:color-mix(in srgb,var(--c) 15%,transparent);color:var(--c);display:grid;place-items:center;cursor:pointer}
.mb .unusedchip:hover{border-style:solid;border-color:var(--c);background:color-mix(in srgb,var(--c) 26%,transparent)}
`;
function Kr({ children: e, overlay: p }) {
  return /* @__PURE__ */ r("div", { className: "mb", children: [
    /* @__PURE__ */ a("style", { children: Vr }),
    /* @__PURE__ */ a("div", { className: "scroll", children: e }),
    p
  ] });
}
const Yr = "M50 4C30 4 12 38 12 62c0 20 17 34 38 34s38-14 38-34C88 38 70 4 50 4Z", Qr = (e) => ba.find((p) => p.key === (e ?? "").toLowerCase()), Zr = {
  gmail: "https://mail.google.com/mail/",
  calendar: "https://calendar.google.com/calendar/",
  drive: "https://drive.google.com/drive/",
  slack: "https://app.slack.com/client",
  discord: "https://discord.com/app",
  linkedin: "https://www.linkedin.com/messaging/",
  notion: "https://www.notion.so/",
  linear: "https://linear.app/",
  trello: "https://trello.com/",
  github: "https://github.com/notifications"
}, Jr = /* @__PURE__ */ new Set(["gmail", "calendar", "drive"]), Xr = (e) => e && /^https?:\/\/[^\s]+$/i.test(e) ? e : void 0, ei = (e, p, u) => {
  const C = Xr(p);
  if (C) {
    const y = /^https:\/\/mail\.google\.com\/mail\/u\/([^/]+)\/(#.*)?$/.exec(C);
    return y && /@|%40/.test(y[1]) ? `https://mail.google.com/mail/?authuser=${y[1].includes("%40") ? y[1] : encodeURIComponent(y[1])}${y[2] ?? ""}` : C;
  }
  const o = Zr[e];
  if (o)
    return Jr.has(e) && u && /^[^@\s]+@[^@\s]+$/.test(u) ? `${o}?authuser=${encodeURIComponent(u)}` : o;
};
function zt({ k: e, url: p, account: u }) {
  const { t: C } = et(), o = Qr(e);
  if (!o) return null;
  const { Icon: y, color: G, name: _, key: S } = o, j = ei(S, p, u), x = C.openIn(_);
  return j ? /* @__PURE__ */ a("a", { className: "src", href: j, target: "_blank", rel: "noopener noreferrer", title: x, "aria-label": x, style: { color: G }, children: /* @__PURE__ */ a(y, { size: 17 }) }) : /* @__PURE__ */ a("span", { className: "src", title: _, style: { color: G }, children: /* @__PURE__ */ a(y, { size: 17 }) });
}
function At({ cfg: e, space: p, account: u }) {
  return !p && !u ? null : /* @__PURE__ */ r("div", { className: "tagrow", children: [
    p ? /* @__PURE__ */ r("span", { className: "itag", children: [
      /* @__PURE__ */ a("i", { style: { background: yt(e, p) } }),
      p
    ] }) : null,
    u ? /* @__PURE__ */ a("span", { className: "itag acc", children: u }) : null
  ] });
}
const mo = 864e5, ai = (e = /* @__PURE__ */ new Date()) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`, it = (e, p) => Math.max(0, Math.round((Date.parse(p) - Date.parse(e.firstSeen)) / mo)), On = 3, Hn = 7, ti = 30;
function ni() {
  var W, Ie, De;
  const { cfg: e, loaded: p } = Ft(), u = mt(), [C, o] = B({});
  ae(() => {
    let i = !0;
    const $ = async () => {
      try {
        const K = await u.get("/apps/alba/api/task-state");
        i && K && typeof K == "object" && o(K);
      } catch {
      }
    };
    $();
    const D = setInterval($, 15e3);
    return () => {
      i = !1, clearInterval(D);
    };
  }, []);
  const y = Jn(), [G, _] = B({});
  ae(() => {
    u.get("/apps/alba/api/feedback").then((i) => _(Object.fromEntries(((i == null ? void 0 : i.votes) ?? []).map(($) => [$.key, $.vote])))).catch(() => {
    });
  }, []);
  const { t: S } = et(), { openChat: j } = en(), x = e.brief, [ee] = nn(), de = uo(e), V = ee === Ue || de.includes(ee) ? ee : Ue, ue = (i) => V === Ue || i.space === V, re = ai(), Ce = (e.tasks ?? ((x == null ? void 0 : x.todos) ?? []).map((i, $) => ({ id: "legacy-" + $, title: i.title, body: i.body, source: i.source, space: i.space, account: i.account, firstSeen: re, status: i.done ? "done" : "open", doneAt: i.done ? re : void 0, doneBy: "user" }))).map((i) => C[i.id] ? { ...i, status: C[i.id].status, doneAt: C[i.id].doneAt, doneBy: "user", archived: !!C[i.id].archived } : i), za = (i) => ue(i), qe = Ce.filter((i) => i.status === "open" && za(i)), ta = qe.filter((i) => it(i, re) < Hn).sort((i, $) => it($, re) - it(i, re)), J = qe.filter((i) => it(i, re) >= Hn), na = Ce.filter((i) => i.status === "done" && !i.archived && i.doneAt === re && za(i)), ca = Ce.filter((i) => i.status !== "open" && !i.archived && i.doneAt !== re && za(i) && (Date.parse(re) - Date.parse(i.doneAt ?? re)) / mo <= ti), fa = ((x == null ? void 0 : x.updates) ?? []).filter(ue), Se = (i, $) => {
    const D = { ...i, ...$ };
    o((K) => {
      const ge = { ...K };
      return D.status === "open" ? delete ge[i.id] : ge[i.id] = { status: D.status, doneAt: D.doneAt, archived: !!D.archived }, ge;
    }), u.post("/apps/alba/api/task-state", { id: i.id, title: i.title, source: i.source, account: i.account, url: i.url, status: D.status, doneAt: D.doneAt, archived: !!D.archived }).catch(() => y(S.saveFail));
  }, Ve = (i) => Se(i, { archived: !0 }), da = (i) => Se(i, { status: "done", doneAt: re, doneBy: "user" }), xa = (i) => Se(i, { status: "dismissed", doneAt: re, doneBy: "user" }), Ua = (i) => Se(i, { status: "open", doneAt: void 0, doneBy: void 0, archived: !1 }), Ra = (i, $, D, K) => {
    const ge = [i, $, D ? `(${[D, K].filter(Boolean).join(" · ")})` : ""].filter(Boolean).join(`
`);
    try {
      j({ agent: "alba-bot", message: ge, autoSend: !1 });
    } catch {
      y(S.chatFail);
    }
  }, me = "push:" + ((x == null ? void 0 : x.generatedAt) ?? ""), fe = !!(x != null && x.push) && (C[me] ? C[me].status === "done" : !!x.push.done), Ke = (i) => {
    var D;
    const $ = i ? "done" : "dismissed";
    o((K) => ({ ...K, [me]: { status: $, doneAt: re } })), u.post("/apps/alba/api/task-state", { id: me, title: ((D = x == null ? void 0 : x.push) == null ? void 0 : D.title) ?? "", source: "alba", status: $, doneAt: re }).catch(() => y(S.saveFail));
  }, He = () => {
    var $, D;
    const i = (($ = x == null ? void 0 : x.push) == null ? void 0 : $.prompt) || ((D = x == null ? void 0 : x.push) == null ? void 0 : D.title) || "";
    try {
      j({ agent: "alba-bot", message: i, autoSend: !1 });
    } catch {
      y(S.chatFail);
    }
  }, [R, Ye] = B(!1), ye = I(null);
  return ae(() => {
    if (!R) return;
    const i = ($) => {
      ye.current && !ye.current.contains($.target) && Ye(!1);
    };
    return document.addEventListener("mousedown", i), () => document.removeEventListener("mousedown", i);
  }, [R]), x ? /* @__PURE__ */ a(ea, { children: /* @__PURE__ */ r("div", { className: "paper serif", children: [
    /* @__PURE__ */ r("div", { className: "stage", children: [
      /* @__PURE__ */ a("div", { className: "vside vleft", children: x.dateLabel }),
      /* @__PURE__ */ a("div", { className: "vside vright", children: (() => {
        const i = /^(\d{1,2})[:.](\d{2})$/.exec(String(x.timeLabel ?? "").trim());
        if (!i) return x.timeLabel;
        const $ = Number(i[1]);
        return `${$ % 12 || 12}:${i[2]} ${$ < 12 ? "AM" : "PM"}`;
      })() }),
      (W = x.unread) != null && W.length ? /* @__PURE__ */ r("div", { className: "unreadwrap", ref: ye, children: [
        /* @__PURE__ */ a("button", { type: "button", className: "ib unreadbtn", title: S.unread, "aria-label": S.unread, onClick: () => Ye((i) => !i), children: /* @__PURE__ */ a(dr, { size: 15 }) }),
        R ? /* @__PURE__ */ r("div", { className: "unreadpop", children: [
          /* @__PURE__ */ a("b", { children: S.unread }),
          /* @__PURE__ */ a("ul", { children: x.unread.map((i, $) => /* @__PURE__ */ a("li", { children: i }, $)) })
        ] }) : null
      ] }) : null,
      (() => {
        const i = In(x.generatedAt);
        return /* @__PURE__ */ a("div", { className: "hero", style: { backgroundImage: `radial-gradient(ellipse 60% 70% at 50% 50%,rgba(8,8,10,.46),rgba(8,8,10,.16) 70%,rgba(8,8,10,.06)),url("${i.url}")` }, children: /* @__PURE__ */ r("div", { className: "ttl", children: [
          /* @__PURE__ */ a("i", { children: S.heroPre }),
          /* @__PURE__ */ a("b", { children: x.weekday ?? "" })
        ] }) });
      })()
    ] }),
    /* @__PURE__ */ r("div", { className: "cap", children: [
      /* @__PURE__ */ a("span", { className: "who", children: x.caption ?? "Alba" }),
      (() => {
        const i = In(x.generatedAt);
        return /* @__PURE__ */ r("span", { className: "art", children: [
          i.title,
          ", ",
          i.artist,
          ", ",
          i.year
        ] });
      })()
    ] }),
    x.headline ? /* @__PURE__ */ a("p", { className: "lead", children: x.headline }) : null,
    (Ie = x.push) != null && Ie.title ? /* @__PURE__ */ r("div", { className: "sect push fullrow", style: { "--i": 0 }, children: [
      /* @__PURE__ */ r("div", { className: "sec", children: [
        /* @__PURE__ */ a("h2", { children: S.secPush }),
        /* @__PURE__ */ r("div", { className: "golink", children: [
          /* @__PURE__ */ r("button", { className: "go" + (fe ? " hatched" : ""), onClick: He, "aria-label": S.chatAbout, children: [
            fe ? /* @__PURE__ */ r("svg", { className: "burst hatchsvg", viewBox: "0 0 100 100", "aria-hidden": "true", children: [
              /* @__PURE__ */ r("defs", { children: [
                /* @__PURE__ */ a("clipPath", { id: "albaBelow", children: /* @__PURE__ */ a("path", { d: "M0 100V56L10 54L20 64L30 52L40 64L50 53L60 64L70 52L80 64L90 54L100 56V100Z" }) }),
                /* @__PURE__ */ a("clipPath", { id: "albaAbove", children: /* @__PURE__ */ a("path", { d: "M0 0H100V56L90 54L80 64L70 52L60 64L50 53L40 64L30 52L20 64L10 54L0 56Z" }) }),
                /* @__PURE__ */ a("clipPath", { id: "albaEgg", children: /* @__PURE__ */ a("path", { d: "M50 4C30 4 12 38 12 62c0 20 17 34 38 34s38-14 38-34C88 38 70 4 50 4Z" }) }),
                /* @__PURE__ */ r("linearGradient", { id: "albaCb", x1: "0", y1: "0", x2: "0", y2: "1", children: [
                  /* @__PURE__ */ a("stop", { offset: "0", stopColor: "#FFF08A" }),
                  /* @__PURE__ */ a("stop", { offset: "1", stopColor: "#FBC93A" })
                ] })
              ] }),
              /* @__PURE__ */ a("ellipse", { cx: "50", cy: "95", rx: "30", ry: "3", fill: "#000", opacity: ".25" }),
              /* @__PURE__ */ r("g", { className: "hs-chick", children: [
                /* @__PURE__ */ a("ellipse", { cx: "50", cy: "62", rx: "18", ry: "22", fill: "url(#albaCb)" }),
                /* @__PURE__ */ a("ellipse", { cx: "50", cy: "66", rx: "10", ry: "14", fill: "#FFF7B8", opacity: ".85" }),
                /* @__PURE__ */ a("ellipse", { cx: "33", cy: "60", rx: "5", ry: "9", transform: "rotate(14 33 60)", fill: "#F7BD28", stroke: "#E5A512", strokeWidth: ".8" }),
                /* @__PURE__ */ a("ellipse", { cx: "67", cy: "60", rx: "5", ry: "9", transform: "rotate(-14 67 60)", fill: "#F7BD28", stroke: "#E5A512", strokeWidth: ".8" }),
                /* @__PURE__ */ a("circle", { cx: "50", cy: "38", r: "15", fill: "url(#albaCb)" }),
                /* @__PURE__ */ a("path", { d: "M45 24 Q44 16 48.5 19 Q50 12 53 19 Q57.5 16 56 24", fill: "#FBC93A", stroke: "#E5A512", strokeWidth: ".8", strokeLinejoin: "round" }),
                /* @__PURE__ */ a("ellipse", { cx: "43.5", cy: "37", rx: "2.2", ry: "2.8", fill: "#2B1405" }),
                /* @__PURE__ */ a("ellipse", { cx: "56.5", cy: "37", rx: "2.2", ry: "2.8", fill: "#2B1405" }),
                /* @__PURE__ */ a("circle", { cx: "44.2", cy: "35.9", r: ".85", fill: "#fff" }),
                /* @__PURE__ */ a("circle", { cx: "57.2", cy: "35.9", r: ".85", fill: "#fff" }),
                /* @__PURE__ */ a("circle", { cx: "38.5", cy: "42.5", r: "2.6", fill: "#FB7185", opacity: ".4" }),
                /* @__PURE__ */ a("circle", { cx: "61.5", cy: "42.5", r: "2.6", fill: "#FB7185", opacity: ".4" }),
                /* @__PURE__ */ a("path", { d: "M46.5 41 Q50 39.4 53.5 41 Q50 47.5 46.5 41 Z", fill: "#F59E0B" }),
                /* @__PURE__ */ a("path", { d: "M47.6 42 Q50 41.3 52.4 42", stroke: "#B9650A", strokeWidth: ".6", fill: "none", strokeLinecap: "round" })
              ] }),
              /* @__PURE__ */ r("g", { clipPath: "url(#albaBelow)", children: [
                /* @__PURE__ */ a("path", { className: "eggp", d: "M50 4C30 4 12 38 12 62c0 20 17 34 38 34s38-14 38-34C88 38 70 4 50 4Z" }),
                /* @__PURE__ */ a("path", { className: "shine", d: "M24 70c1 8 5 14 11 18", opacity: ".6" })
              ] }),
              /* @__PURE__ */ a("g", { clipPath: "url(#albaEgg)", children: /* @__PURE__ */ a("path", { d: "M10 54L20 64L30 52L40 64L50 53L60 64L70 52L80 64L90 54", fill: "none", stroke: "#F0B987", strokeWidth: "1.3", strokeLinejoin: "round" }) }),
              /* @__PURE__ */ r("g", { className: "hs-cap", children: [
                /* @__PURE__ */ r("g", { clipPath: "url(#albaAbove)", children: [
                  /* @__PURE__ */ a("path", { className: "eggp", d: "M50 4C30 4 12 38 12 62c0 20 17 34 38 34s38-14 38-34C88 38 70 4 50 4Z" }),
                  /* @__PURE__ */ a("path", { className: "shine", d: "M30 46c3-14 10-25 19-31" })
                ] }),
                /* @__PURE__ */ a("g", { clipPath: "url(#albaEgg)", children: /* @__PURE__ */ a("path", { d: "M10 54L20 64L30 52L40 64L50 53L60 64L70 52L80 64L90 54", fill: "none", stroke: "#F0B987", strokeWidth: "1.3", strokeLinejoin: "round" }) })
              ] })
            ] }) : null,
            fe ? null : /* @__PURE__ */ r("svg", { className: "burst", viewBox: "0 0 100 100", "aria-hidden": "true", children: [
              /* @__PURE__ */ a("path", { className: "eggp", d: Yr }),
              /* @__PURE__ */ a("path", { className: "shine", d: "M30 46c3-14 10-25 19-31" })
            ] }),
            /* @__PURE__ */ r("span", { className: "golbl", children: [
              /* @__PURE__ */ a("i", { className: fe ? "off" : "", children: S.goLines.join(" ") }),
              /* @__PURE__ */ a("i", { className: fe ? "" : "off", children: S.goDone })
            ] })
          ] }),
          /* @__PURE__ */ a("button", { className: "gocheck", title: fe ? S.reopen : S.done, "aria-label": fe ? S.reopen : S.done, onClick: () => Ke(!fe), children: /* @__PURE__ */ a(Ht, { size: 13 }) }),
          /* @__PURE__ */ r("div", { className: "gocard", "aria-hidden": "true", children: [
            /* @__PURE__ */ r("b", { children: [
              /* @__PURE__ */ a(ut, { size: 15 }),
              " ",
              S.chatAbout
            ] }),
            /* @__PURE__ */ r("i", { children: [
              "“",
              x.push.prompt || x.push.title,
              "”"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ r("div", { className: "pushbody", children: [
        /* @__PURE__ */ a("h3", { children: x.push.title }),
        x.push.body ? /* @__PURE__ */ a("p", { children: x.push.body }) : null
      ] })
    ] }) : null,
    /* @__PURE__ */ r("div", { className: "cols swap", children: [
      /* @__PURE__ */ r("div", { children: [
        (De = x.reminders) != null && De.length ? /* @__PURE__ */ r("div", { className: "sect remind", style: { "--i": 0 }, children: [
          /* @__PURE__ */ a("div", { className: "sec", children: /* @__PURE__ */ a("h2", { children: S.remTitle }) }),
          x.reminders.map((i, $) => /* @__PURE__ */ r("div", { className: "ritem", children: [
            /* @__PURE__ */ a(pr, { size: 17 }),
            /* @__PURE__ */ r("div", { children: [
              i.text,
              i.since ? /* @__PURE__ */ a("small", { children: S.remSince(i.since) }) : null
            ] })
          ] }, $))
        ] }) : null,
        /* @__PURE__ */ r("div", { className: "sect", children: [
          /* @__PURE__ */ a("div", { className: "sec", children: /* @__PURE__ */ a("h2", { children: S.secTodos }) }),
          ta.length + na.length === 0 ? /* @__PURE__ */ a("p", { style: { color: "var(--muted)" }, children: S.noTasks }) : null,
          [...ta, ...na].map((i, $) => {
            const D = it(i, re), K = i.status === "done";
            return /* @__PURE__ */ r("div", { className: "todo" + (K ? " done" : ""), style: { "--i": $ }, children: [
              /* @__PURE__ */ a("button", { className: "circle" + (K ? " on" : ""), onClick: () => K ? Ua(i) : da(i), "aria-label": S.done, children: K ? /* @__PURE__ */ a(Ht, { size: 14 }) : null }),
              /* @__PURE__ */ r("div", { children: [
                /* @__PURE__ */ r("h3", { children: [
                  i.title,
                  i.tag ? /* @__PURE__ */ a("em", { className: i.hot ? "hot" : "", children: i.tag }) : null,
                  /* @__PURE__ */ a(zt, { k: i.source, url: i.url, account: i.account }),
                  /* @__PURE__ */ a("button", { className: "itemchat", title: S.chatAbout, "aria-label": S.chatAbout, onClick: () => Ra(i.title, i.body, i.source, i.account), children: /* @__PURE__ */ a(ut, { size: 15 }) }),
                  !K && D >= 1 ? /* @__PURE__ */ r("span", { className: "age" + (D >= On ? " late" : ""), children: [
                    D >= On ? S.late + " · " : "",
                    S.ageDays(D)
                  ] }) : null,
                  K && i.doneBy === "source" ? /* @__PURE__ */ a("span", { className: "age", children: S.viaSource }) : null
                ] }),
                i.body ? /* @__PURE__ */ a("p", { children: i.body }) : null,
                /* @__PURE__ */ a(At, { cfg: e, space: i.space, account: i.account }),
                K ? /* @__PURE__ */ a("div", { className: "rowbtns", children: /* @__PURE__ */ r("button", { className: "lnk", onClick: () => Ve(i), children: [
                  /* @__PURE__ */ a(Rt, { size: 11 }),
                  " ",
                  S.archiveTask
                ] }) }) : /* @__PURE__ */ a("div", { className: "rowbtns", children: /* @__PURE__ */ a("button", { className: "lnk", onClick: () => xa(i), children: S.dismiss }) })
              ] })
            ] }, i.id);
          }),
          J.length ? /* @__PURE__ */ r("details", { className: "fold", open: !0, children: [
            /* @__PURE__ */ r("summary", { children: [
              S.parked,
              " (",
              J.length,
              ")"
            ] }),
            J.map((i) => /* @__PURE__ */ r("div", { className: "todo parked", children: [
              /* @__PURE__ */ a("button", { className: "circle", onClick: () => da(i), "aria-label": S.done }),
              /* @__PURE__ */ r("div", { children: [
                /* @__PURE__ */ r("h3", { children: [
                  i.title,
                  i.tag ? /* @__PURE__ */ a("em", { className: i.hot ? "hot" : "", children: i.tag }) : null,
                  /* @__PURE__ */ a(zt, { k: i.source, url: i.url, account: i.account }),
                  /* @__PURE__ */ a("button", { className: "itemchat", title: S.chatAbout, "aria-label": S.chatAbout, onClick: () => Ra(i.title, i.body, i.source, i.account), children: /* @__PURE__ */ a(ut, { size: 15 }) }),
                  /* @__PURE__ */ a("span", { className: "age", children: S.ageDays(it(i, re)) })
                ] }),
                i.body ? /* @__PURE__ */ a("p", { children: i.body }) : null,
                /* @__PURE__ */ a(At, { cfg: e, space: i.space, account: i.account }),
                /* @__PURE__ */ a("div", { className: "rowbtns", children: /* @__PURE__ */ a("button", { className: "lnk", onClick: () => xa(i), children: S.dismiss }) })
              ] })
            ] }, i.id))
          ] }) : null,
          ca.length ? /* @__PURE__ */ r("details", { className: "fold", children: [
            /* @__PURE__ */ a("summary", { children: S.completed(ca.length) }),
            /* @__PURE__ */ a("div", { className: "rowbtns", style: { margin: "0 0 14px" }, children: /* @__PURE__ */ r("button", { className: "lnk", onClick: () => ca.forEach(Ve), children: [
              /* @__PURE__ */ a(Rt, { size: 11 }),
              " ",
              S.archiveAll
            ] }) }),
            ca.map((i) => /* @__PURE__ */ r("div", { className: "todo done", children: [
              /* @__PURE__ */ a("button", { className: "circle on", onClick: () => Ua(i), "aria-label": S.reopen, children: /* @__PURE__ */ a(Ht, { size: 14 }) }),
              /* @__PURE__ */ r("div", { children: [
                /* @__PURE__ */ r("h3", { children: [
                  i.title,
                  i.tag ? /* @__PURE__ */ a("em", { className: i.hot ? "hot" : "", children: i.tag }) : null,
                  /* @__PURE__ */ a(zt, { k: i.source, url: i.url, account: i.account }),
                  i.doneBy === "source" ? /* @__PURE__ */ a("span", { className: "age", children: S.viaSource }) : null
                ] }),
                /* @__PURE__ */ a(At, { cfg: e, space: i.space, account: i.account }),
                /* @__PURE__ */ a("div", { className: "rowbtns", children: /* @__PURE__ */ r("button", { className: "lnk", onClick: () => Ve(i), children: [
                  /* @__PURE__ */ a(Rt, { size: 11 }),
                  " ",
                  S.archiveTask
                ] }) })
              ] })
            ] }, i.id))
          ] }) : null
        ] })
      ] }),
      /* @__PURE__ */ a("div", { children: fa.length ? /* @__PURE__ */ r("div", { className: "sect", children: [
        /* @__PURE__ */ a("div", { className: "sec", children: /* @__PURE__ */ a("h2", { children: S.secUpdates }) }),
        fa.map((i, $) => /* @__PURE__ */ r("div", { className: "upd", style: { "--i": $ }, children: [
          /* @__PURE__ */ a("span", { className: "n", children: String($ + 1).padStart(2, "0") }),
          /* @__PURE__ */ r("div", { children: [
            /* @__PURE__ */ r("h3", { children: [
              i.title,
              i.tag ? /* @__PURE__ */ a("em", { className: i.hot ? "hot" : "", children: i.tag }) : null,
              /* @__PURE__ */ a("button", { className: "itemchat", title: S.chatAbout, "aria-label": S.chatAbout, onClick: () => Ra(i.title, i.body, i.source, i.account), children: /* @__PURE__ */ a(ut, { size: 15 }) })
            ] }),
            i.body ? /* @__PURE__ */ r("p", { children: [
              i.body,
              /* @__PURE__ */ a(zt, { k: i.source, url: i.url, account: i.account })
            ] }) : null,
            (() => {
              const D = `${x.generatedAt}|${i.title}`, K = G[D] ?? 0, ge = (Re) => {
                const pa = K === Re ? 0 : Re;
                _((Qe) => ({ ...Qe, [D]: pa })), u.post("/apps/alba/api/feedback", { key: D, vote: pa, title: i.title, tag: i.tag, source: i.source, space: i.space }).catch(() => y(S.saveFail));
              };
              return /* @__PURE__ */ r("div", { className: "updfoot", children: [
                /* @__PURE__ */ a(At, { cfg: e, space: i.space, account: i.account }),
                /* @__PURE__ */ r("span", { className: "votes" + (K ? " set" : ""), children: [
                  /* @__PURE__ */ a("button", { className: "vote" + (K === 1 ? " on" : ""), title: S.voteUp, "aria-label": S.voteUp, "aria-pressed": K === 1, onClick: () => ge(1), children: /* @__PURE__ */ a(ur, { size: 14 }) }),
                  /* @__PURE__ */ a("button", { className: "vote down" + (K === -1 ? " on" : ""), title: S.voteDown, "aria-label": S.voteDown, "aria-pressed": K === -1, onClick: () => ge(-1), children: /* @__PURE__ */ a(mr, { size: 14 }) })
                ] })
              ] });
            })()
          ] })
        ] }, $))
      ] }) : null })
    ] }, V)
  ] }) }) : /* @__PURE__ */ r("div", { className: "card blank", children: [
    /* @__PURE__ */ a(Nt, { size: 34 }),
    /* @__PURE__ */ a("h1", { style: { marginTop: 12 }, children: p ? S.emptyTitle("") : S.loading }),
    /* @__PURE__ */ a("p", { className: "sub", children: S.emptyBody })
  ] });
}
const oi = {
  gmail: "Concentrati sulle mail che richiedono una mia risposta o una decisione, da persone reali, con scadenze o soldi di mezzo. Ignora newsletter, promozioni e notifiche automatiche, salvo che contengano qualcosa su cui agire.",
  calendar: "Elenca gli appuntamenti di oggi con orario, chi partecipa e cosa preparare. Segnala sovrapposizioni e inviti a cui non ho ancora risposto. Indica il primo spazio libero.",
  drive: "Segnala i file condivisi con me o modificati da altri che potrei dover leggere o approvare. Ignora le mie modifiche.",
  slack: "Concentrati su menzioni dirette, messaggi privati e thread in cui qualcuno aspetta una mia risposta. Ignora le chiacchiere generali e i bot.",
  youtrack: "Concentrati sui ticket assegnati a me, bloccati o scaduti, e sui commenti che mi fanno una domanda.",
  jira: "Concentrati sulle issue assegnate a me, bloccate o scadute, e sui commenti che mi fanno una domanda.",
  confluence: "Segnala le pagine che osservo modificate da altri di recente. Ignora le mie modifiche.",
  folder: "Leggi solo i 3-5 file modificati più di recente in questa cartella. Per ciascuno riassumi in poche righe cosa è stato fatto o deciso. Ignora i file più vecchi. Controlla se c'è del lavoro in sospeso.",
  claudecode: "Leggi le conversazioni più recenti (ultimi giorni) e riprendi cosa stavo facendo: su cosa stavo lavorando, cosa ho deciso, cosa è rimasto a metà o non completato. Segnalami solo quello che sembra ancora aperto.",
  kiro: "Leggi le sessioni più recenti (ultimi giorni) e riprendi cosa stavo facendo: su cosa stavo lavorando, cosa ho deciso, cosa è rimasto a metà o non completato. Segnalami solo quello che sembra ancora aperto.",
  googlechat: "Concentrati sui messaggi diretti e sulle stanze dove qualcuno mi ha taggato. Ignora il resto delle stanze di gruppo.",
  github: "Concentrati su PR in attesa della mia revisione, workflow falliti sui miei repository e richieste di review o di risposta. Ignora il resto.",
  web: "Cerca notizie recenti sui temi del mio lavoro e dei miei interessi. Segnala solo ciò che cambia qualcosa per me: una novità importante, una scadenza, un'occasione. Ignora il resto.",
  _: "Concentrati su ciò che richiede la mia attenzione o una decisione oggi. Ignora il rumore."
}, ri = {
  gmail: "Focus on mail that needs my reply or a decision, from real people, with deadlines or money involved. Ignore newsletters, promotions and automatic notifications unless something in them needs action.",
  calendar: "List today's meetings with time, who is in and what to prepare. Flag overlaps and invites I have not answered yet. Mention the first free slot.",
  drive: "Point out files shared with me or edited by others that I may need to read or approve. Ignore my own edits.",
  slack: "Focus on direct mentions, DMs and threads where someone is waiting for my answer. Ignore general chatter and bots.",
  youtrack: "Focus on issues assigned to me, blocked or past due, and comments that ask me something.",
  jira: "Focus on issues assigned to me, blocked or past due, and comments that ask me something.",
  confluence: "Point out pages I watch that were recently edited by others. Ignore my own edits.",
  folder: "Read only the 3-5 most recently modified files in this folder. For each, summarize in a few lines what was done or decided. Ignore older files. Check whether there is any pending work.",
  claudecode: "Read the most recent conversations (last few days) and remind me what I was doing: what I was working on, what I decided, what was left half-done or unfinished. Only flag what still looks open.",
  kiro: "Read the most recent sessions (last few days) and remind me what I was doing: what I was working on, what I decided, what was left half-done or unfinished. Only flag what still looks open.",
  googlechat: "Focus on direct messages and on rooms where someone tagged me. Ignore the rest of the group rooms.",
  github: "Focus on PRs waiting for my review, failed workflows on my repositories and review or reply requests. Ignore the rest.",
  web: "Look for recent news on the topics of my work and interests. Flag only what changes something for me: a real development, a deadline, an opportunity. Ignore the rest.",
  _: "Focus on what needs my attention or a decision today. Ignore noise."
}, Rn = (e, p) => {
  const u = p.toLowerCase().startsWith("it") ? oi : ri;
  return u[e] ?? u._;
}, Ja = ["youtrack", "jira", "confluence", "gmail", "calendar", "drive", "googlechat", "slack", "notion", "linear", "trello", "github", "outlook"], Ut = [], ii = () => Math.random().toString(36).slice(2, 9), Pe = "*";
function si() {
  const { cfg: e, save: p, saveTasks: u, saveBrief: C } = Ft(), { t: o, code: y, lang: G } = et(), _ = mt(), { openChat: S } = en(), [j, x] = B({}), [ee, de] = B(""), [V, ue] = B({}), [re, la] = B({}), [Ce, za] = B({}), [qe, ta] = B(null);
  ae(() => {
    if (!qe) return;
    const l = setTimeout(() => ta(null), 2e4);
    return () => clearTimeout(l);
  }, [qe]);
  const [J, na] = B(!1), [ca, fa] = B({}), [Se, Ve] = B({ id: "", secret: "" }), [da, xa] = B(null), [Ua, Ra] = B(null), [me, fe] = B({ url: "", token: "" }), [Ke, He] = B(!1), [R, Ye] = B({}), [ye, W] = B(() => {
    try {
      return JSON.parse(localStorage.getItem("alba.expandedEmpty") || "{}");
    } catch {
      return {};
    }
  }), Ie = (l) => W((k) => {
    const h = { ...k, [l]: !0 };
    try {
      localStorage.setItem("alba.expandedEmpty", JSON.stringify(h));
    } catch {
    }
    return h;
  }), De = (l) => W((k) => {
    const h = { ...k };
    delete h[l];
    try {
      localStorage.setItem("alba.expandedEmpty", JSON.stringify(h));
    } catch {
    }
    return h;
  }), i = async (l, k) => {
    Ye((M) => ({ ...M, [l]: !0 }));
    const h = Date.now();
    try {
      await k();
    } finally {
      const M = Math.max(0, 1e3 - (Date.now() - h));
      setTimeout(() => Ye((z) => ({ ...z, [l]: !1 })), M);
    }
  }, [$, D] = B(""), K = async () => {
    try {
      const l = await _.get("/apps/alba/api/status");
      l != null && l.accounts && (x(l.accounts), de(l.store ?? ""), ue(l.googleClientBySpace ?? {}), la(l.secrets ?? {}));
    } catch {
    }
  };
  ae(() => {
    K();
    const l = setInterval(() => void K(), 2e4);
    return () => clearInterval(l);
  }, []);
  const ge = async (l, k) => {
    try {
      return await _.post("/apps/alba/api/" + l, k);
    } catch (h) {
      const M = /"error"\s*:\s*"([^"]+)"/.exec(String((h == null ? void 0 : h.message) ?? h));
      return { error: M ? M[1] : "Errore" };
    }
  }, Re = async (l, k) => {
    var M, z;
    if (He(!0), D(""), k === "gmail") {
      const c = ((z = (M = e.accounts[k]) == null ? void 0 : M.find((xe) => xe.id === l)) == null ? void 0 : z.space) ?? "";
      if (!V[c]) {
        const xe = await ge("google-client", { accountId: l, clientId: Se.id, clientSecret: Se.secret });
        if (Ve({ id: Se.id, secret: "" }), !(xe != null && xe.ok)) {
          He(!1), D((xe == null ? void 0 : xe.error) || "Errore");
          return;
        }
        ue((we) => ({ ...we, [c]: !0 }));
      }
      const F = await ge("connect", { app: k, accountId: l });
      if (He(!1), !(F != null && F.authUrl)) {
        D((F == null ? void 0 : F.error) || "Errore");
        return;
      }
      window.open(F.authUrl, "_blank", "noopener"), xa(l);
      const se = Date.now(), oe = setInterval(async () => {
        await K(), Date.now() - se > 18e4 && (clearInterval(oe), xa(null));
      }, 3e3);
      return;
    }
    const h = await ge("connect", { app: k, accountId: l, url: me.url, token: me.token });
    fe({ url: me.url, token: "" }), He(!1), h != null && h.ok ? (Ra(null), fe({ url: "", token: "" }), K()) : D((h == null ? void 0 : h.error) || "Errore");
  }, pa = { discord: "https://discord.com/login", linkedin: "https://www.linkedin.com/login", telegram: "https://web.telegram.org/", teams: "https://teams.microsoft.com/" }, Qe = async (l) => {
    var M;
    const k = l.filter((z) => Ja.includes(z.key)), h = l.filter((z) => !Ja.includes(z.key));
    if (k.length) {
      const z = (M = await ge("setup/start", { accountIds: k.map((c) => c.a.id), lang: y })) == null ? void 0 : M.url;
      if (z) {
        ta(z), na(!1);
        try {
          window.open(z, "_blank", "noopener");
        } catch {
        }
      }
    }
    if (h.length) {
      h.forEach((c) => {
        Tn(c.a.method) || _e(c.key, c.a.id, { method: "page" });
      });
      const z = [...new Set(h.map((c) => pa[c.key]).filter(Boolean))];
      z.length && window.dispatchEvent(new CustomEvent("alba:ask", { detail: { message: "Open " + (z.length > 1 ? "these addresses, one tab each," : "this address") + " with the browser tool (op navigate, the url goes inside args) and stop there. Do not click, type or read anything: " + z.join(" ") } }));
    }
  };
  ae(() => {
    let l = !0;
    const k = setInterval(async () => {
      try {
        const h = await _.get("/apps/alba/api/open-requests");
        if (!l || !Array.isArray(h == null ? void 0 : h.requests)) return;
        for (const M of h.requests)
          window.dispatchEvent(new CustomEvent("alba:ask", { detail: { message: "Open this address with the browser tool (op navigate, the url goes inside args) and stop there. Do not click, type or read anything: " + M.url } }));
      } catch {
      }
    }, 3e3);
    return () => {
      l = !1, clearInterval(k);
    };
  }, []);
  const at = (l, k) => i(l, async () => {
    He(!0), D("");
    const h = await ge("secret-check", { accountId: l });
    He(!1), h != null && h.ok || D((h == null ? void 0 : h.error) || "Errore"), await K();
  }), tt = async (l) => {
    He(!0), D("");
    const k = await ge("secret-set", { accountId: l, value: ca[l] ?? "" });
    fa((h) => ({ ...h, [l]: "" })), He(!1), k != null && k.ok ? za((h) => ({ ...h, [l]: !1 })) : D((k == null ? void 0 : k.error) || "Errore"), K();
  }, Ne = (l, k, h) => {
    const M = o.secAskMsg.replace("{app}", k).replace("{acc}", h.label).replace("{sp}", h.space);
    window.dispatchEvent(new CustomEvent("alba:ask", { detail: { message: M } }));
  }, va = (l) => i(l, async () => {
    await ge("refresh", { accountId: l }), await K();
  }), [ua, Ea] = nn(), [oa, je] = B({}), ie = e.spaces.includes(ua) ? ua : e.spaces[0] ?? Pe, Ze = ie === Pe ? e.spaces[0] ?? "" : ie, Va = (l) => l === Pe ? "#64748B" : yt(e, l), La = ba.flatMap(({ key: l, name: k }) => (e.accounts[l] ?? []).filter((h) => {
    var M, z;
    return h.enabled && (Ja.includes(l) ? !j[h.id] : ((z = (M = e.health) == null ? void 0 : M[h.id]) == null ? void 0 : z.status) !== "ok") && (ie === Pe || h.space === ie);
  }).map((h) => ({ key: l, name: k, a: h }))), Ka = () => {
    const l = ba.flatMap(({ key: k, name: h }) => (e.accounts[k] ?? []).filter((M) => M.enabled && (ie === Pe || M.space === ie)).map((M) => ({ key: k, name: h, a: M })));
    Qe(l.filter(({ key: k, a: h }) => {
      var M, z;
      return Ja.includes(k) ? !j[h.id] : ((z = (M = e.health) == null ? void 0 : M[h.id]) == null ? void 0 : z.status) !== "ok";
    }));
  }, Pa = (l, k) => p({ ...e, accounts: { ...e.accounts, [l]: k } }), Y = { claudecode: "~/.claude/projects", kiro: "~/.kiro/sessions" }, ya = (l) => {
    const k = (oa[l] ?? "").trim() || Y[l] || "";
    if (!k || !Ze) return;
    const h = l === "discord" ? "page" : ["folder", "claudecode", "kiro"].includes(l) ? "folder" : "integration", M = l === "web" ? { verifiedAt: (/* @__PURE__ */ new Date()).toISOString(), web: { mode: "free", sites: [], block: [] } } : {};
    Pa(l, [...e.accounts[l] ?? [], { id: ii(), label: k, space: Ze, method: h, enabled: !0, ...M }]), je({ ...oa, [l]: "" });
  }, _e = (l, k, h) => Pa(l, (e.accounts[l] ?? []).map((M) => M.id === k ? { ...M, ...h } : M)), d = (l, k) => Pa(l, (e.accounts[l] ?? []).filter((h) => h.id !== k)), A = I(e);
  A.current = e;
  const H = I(_e);
  H.current = _e;
  const Q = I({}), ze = { web: { mode: "free", sites: [], block: [] }, patterns: { include: [], exclude: [] }, orgFilter: { mode: "exclude", orgs: [] } }, qa = (l, k, h, M) => {
    const z = k + h + Object.keys(M).join();
    clearTimeout(Q.current[z]), Q.current[z] = setTimeout(() => {
      const c = (A.current.accounts[l] ?? []).find((F) => F.id === k);
      c && H.current(l, k, { [h]: { ...ze[h], ...c[h] ?? {}, ...M } });
    }, 350);
  }, [Aa, kt] = B({}), [Da, Je] = B(null), [Te, Ya] = B(null), [Ba, Ee] = B(null), [ka, Xe] = B(null), [Be, ht] = B(null);
  ae(() => {
    if (!Da && !Te && !Ba && !ka && !Be) return;
    const l = (k) => {
      var M;
      const h = k.target;
      (M = h.closest) != null && M.call(h, ".avpop, .av, .fpop, .fbtn, .orgpop, .orgbtn, .copop, .cobtn, .setbtn") || (Je(null), Ya(null), Ee(null), Xe(null), ht(null));
    };
    return document.addEventListener("mousedown", l), () => document.removeEventListener("mousedown", l);
  }, [Da, Te, Ba, ka, Be]);
  const It = (l) => {
    try {
      return new Intl.DateTimeFormat(G, { weekday: "short" }).format(new Date(2024, 0, l));
    } catch {
      return String(l);
    }
  }, Qa = (l) => {
    var k;
    return ((k = e.frequency) == null ? void 0 : k[l]) ?? { mode: "every", days: [] };
  }, ke = (l, k) => p({ ...e, frequency: { ...e.frequency ?? {}, [l]: k } }), Na = (l) => {
    const k = Math.max(0, Math.round((Date.now() - Date.parse(l)) / 6e4));
    try {
      const h = new Intl.RelativeTimeFormat(y || "en", { numeric: "auto" });
      return k < 60 ? h.format(-k, "minute") : k < 1440 ? h.format(-Math.round(k / 60), "hour") : h.format(-Math.round(k / 1440), "day");
    } catch {
      return l.slice(0, 16).replace("T", " ");
    }
  }, Me = (l, k) => {
    var z;
    if (Ja.includes(l)) {
      const c = j[k.id];
      if (!c) return { dot: "none", text: o.lnkNo };
      if (c.error) {
        const se = /https:\/\/console\.(?:developers|cloud)\.google\.com\/[^\s"'<>]+/.exec(c.error);
        return se && /has not been used|is disabled|accessNotConfigured/i.test(c.error) ? { dot: "bad", text: o.apiOff, title: c.error, href: se[0] } : { dot: "bad", text: c.error, title: c.url };
      }
      const F = l === "gmail" ? o.unitMail : l === "calendar" ? o.unitEvent : l === "drive" ? o.unitFile : l === "slack" || l === "googlechat" ? o.unitMsg : ["notion", "linear", "trello", "github", "outlook", "jira", "confluence"].includes(l) ? o.unitItem : "";
      return { dot: "ok", text: F ? o.lnkOk.split("·")[0] + "· " + String(c.count ?? 0) + " " + F : o.lnkOk.replace("{n}", String(c.count ?? 0)), title: c.lastSync ? Na(c.lastSync) : c.url };
    }
    if (Ut.includes(l)) {
      const c = j[k.id];
      return c != null && c.error ? { dot: "bad", text: c.error } : c ? { dot: "ok", text: o.lnkOk.split("·")[0] + "· " + String(c.count ?? 0), title: c.lastSync ? Na(c.lastSync) : void 0 } : re[k.id] ? { dot: "warn", text: o.secYes } : { dot: "none", text: o.secNo };
    }
    const h = ((z = e.health) == null ? void 0 : z[k.id]) ?? (k.verifiedAt ? { status: "ok", checkedAt: k.verifiedAt } : void 0);
    return Aa[k.id] && Date.now() - Aa[k.id] < 12e4 && !(h && Date.parse(h.checkedAt) > Aa[k.id]) ? { dot: "warn", text: o.stBusy } : h ? h.status === "signin" ? { dot: "bad", text: o.stSignin, title: Na(h.checkedAt) } : h.status === "error" ? { dot: "bad", text: o.stErr, title: h.detail } : l === "discord" ? { dot: "ok", text: o.stOk.replace("{t}", Na(h.checkedAt)) } : Date.now() - Date.parse(h.checkedAt) > 36 * 36e5 ? { dot: "warn", text: o.stOld.replace("{t}", Na(h.checkedAt)) } : { dot: "ok", text: o.stOk.replace("{t}", Na(h.checkedAt)) } : { dot: "none", text: o.stNever };
  }, wa = async (l, k, h) => {
    kt((M) => ({ ...M, [h.id]: Date.now() })), Ye((M) => ({ ...M, [h.id]: !0 })), setTimeout(() => Ye((M) => ({ ...M, [h.id]: !1 })), 1500);
    try {
      const M = await _.post("/apps/alba/api/run-brief", { steps: ["health"] });
      if (M && M.ok === !1) throw new Error(String(M.error || "error"));
    } catch {
      kt((M) => {
        const z = { ...M };
        return delete z[h.id], z;
      });
    }
  }, ja = (l) => Object.values(e.accounts).reduce((k, h) => k + h.filter((M) => l === Pe || M.space === l).length, 0), [_a, Ta] = B(""), [Ga, Ge] = B(!1), [gt, nt] = B(""), ra = I(null);
  ae(() => {
    if (!Ga) return;
    const l = (k) => {
      var M;
      const h = k.target;
      ra.current && !ra.current.contains(h) && !((M = h.closest) != null && M.call(h, ".ichip.more")) && Ge(!1);
    };
    return document.addEventListener("mousedown", l), () => document.removeEventListener("mousedown", l);
  }, [Ga]);
  const bt = (l, k) => {
    var c, F, se;
    const h = k.trim();
    if (!h || h === l || e.spaces.includes(h)) return;
    const M = (oe) => {
      if (!oe || !(l in oe)) return oe;
      const { [l]: xe, ...we } = oe;
      return { ...we, [h]: xe };
    }, z = Object.fromEntries(Object.entries(e.accounts).map(([oe, xe]) => [oe, xe.map((we) => we.space === l ? { ...we, space: h } : we)]));
    p({ ...e, accounts: z, spaces: e.spaces.map((oe) => oe === l ? h : oe), spaceIcons: M(e.spaceIcons), spaceColors: M(e.spaceColors), focus: M(e.focus) }), (c = e.tasks) != null && c.some((oe) => oe.space === l) && u(e.tasks.map((oe) => oe.space === l ? { ...oe, space: h } : oe)), e.brief && C({ ...e.brief, updates: (F = e.brief.updates) == null ? void 0 : F.map((oe) => oe.space === l ? { ...oe, space: h } : oe), todos: (se = e.brief.todos) == null ? void 0 : se.map((oe) => oe.space === l ? { ...oe, space: h } : oe) }), ua === l && Ea(h);
  }, Et = (l) => {
    ja(l) > 0 || (p({ ...e, spaces: e.spaces.filter((k) => k !== l) }), Ea(Pe));
  };
  return /* @__PURE__ */ r(ea, { children: [
    qe ? /* @__PURE__ */ r("div", { className: "loginhint", style: { marginBottom: 14 }, children: [
      /* @__PURE__ */ a("span", { children: o.setupReady }),
      /* @__PURE__ */ r("span", { style: { display: "flex", gap: 6, flex: "none" }, children: [
        /* @__PURE__ */ a("a", { className: "talk", href: qe, target: "_blank", rel: "noopener noreferrer", children: o.setupOpen }),
        /* @__PURE__ */ a("button", { className: "talk", type: "button", onClick: async () => {
          try {
            await navigator.clipboard.writeText(qe);
          } catch {
          }
          na(!0);
        }, children: J ? o.setupCopied : o.setupCopy }),
        /* @__PURE__ */ a("button", { className: "talk", type: "button", onClick: () => ta(null), "aria-label": o.close, title: o.close, children: /* @__PURE__ */ a(Zn, { size: 13 }) })
      ] })
    ] }) : null,
    /* @__PURE__ */ r("h1", { children: [
      o.connTitle,
      La.length > 1 ? /* @__PURE__ */ r("button", { className: "talk connall", onClick: Ka, children: [
        /* @__PURE__ */ a(jt, { size: 13 }),
        " ",
        o.connAll,
        " (",
        La.length,
        ")"
      ] }) : null
    ] }),
    /* @__PURE__ */ a("div", { className: "card about", children: (() => {
      var c;
      const l = e.about ?? "", k = ie !== Pe ? (c = e.aboutBySpace) == null ? void 0 : c[ie] : void 0, h = ie === Pe ? l : k ?? l, M = (F) => {
        if (ie === Pe) {
          p({ ...e, about: F });
          return;
        }
        const se = { ...e.aboutBySpace ?? {} };
        F === l ? delete se[ie] : se[ie] = F, p({ ...e, aboutBySpace: se });
      }, z = ie !== Pe ? /* @__PURE__ */ r("button", { className: "freset", disabled: k === void 0, onClick: () => M(l), children: [
        /* @__PURE__ */ a(Yt, { size: 11 }),
        o.focusReset
      ] }) : null;
      return /* @__PURE__ */ r(ea, { children: [
        /* @__PURE__ */ r("div", { className: "frow", children: [
          /* @__PURE__ */ a("span", { className: "flab", children: o.aboutTitle }),
          ie !== Pe ? /* @__PURE__ */ a("span", { className: "fname", children: ie }) : null,
          z
        ] }),
        /* @__PURE__ */ a("small", { children: o.aboutHint }),
        /* @__PURE__ */ a("textarea", { value: h, maxLength: 400, spellCheck: !1, placeholder: o.aboutPh, "aria-label": o.aboutTitle, onChange: (F) => M(F.target.value) }, ie)
      ] });
    })() }),
    /* @__PURE__ */ r("div", { className: "cards swap", children: [
      ie !== Pe ? (() => {
        const l = ie, k = no(e, l), h = Va(l), M = ja(l);
        return /* @__PURE__ */ r("div", { className: "card spacecfg", style: { "--c": h }, children: [
          /* @__PURE__ */ r("div", { className: "head", children: [
            /* @__PURE__ */ a("div", { className: "tile", style: { background: h, color: "#fff" }, children: /* @__PURE__ */ a(k, { size: 22 }) }),
            /* @__PURE__ */ a("input", { className: "renamein", defaultValue: l, maxLength: 40, title: o.renameSpace, "aria-label": o.renameSpace, onKeyDown: (z) => {
              z.key === "Enter" && z.target.blur();
            }, onBlur: (z) => bt(l, z.target.value) }, l),
            M === 0 ? /* @__PURE__ */ a("button", { className: "ib", title: o.deleteSpace, "aria-label": o.deleteSpace, onClick: () => Et(l), children: /* @__PURE__ */ a(An, { size: 15 }) }) : null
          ] }),
          /* @__PURE__ */ r("div", { className: "pgroup", children: [
            /* @__PURE__ */ r("div", { className: "iconsgrid", children: [
              Object.entries(ao).map(([z, c]) => {
                var se;
                const F = (((se = e.spaceIcons) == null ? void 0 : se[l]) ?? "") === z;
                return /* @__PURE__ */ a("button", { className: "ichip" + (F ? " on" : ""), style: F ? { background: h } : void 0, onClick: () => p({ ...e, spaceIcons: { ...e.spaceIcons ?? {}, [l]: z } }), children: /* @__PURE__ */ a(c, { size: 18 }) }, z);
              }),
              (() => {
                var xe;
                const z = ((xe = e.spaceIcons) == null ? void 0 : xe[l]) ?? "", c = ["Laptop", "Landmark", "Stethoscope"], F = z.startsWith("lu:") && !c.includes(z.slice(3)), se = F ? to(z) : null, oe = (F ? c.slice(0, 2) : c).filter((we) => Ia(we));
                return /* @__PURE__ */ r(ea, { children: [
                  oe.map((we) => {
                    const Oa = Ia(we);
                    if (!Oa) return null;
                    const Le = z === "lu:" + we;
                    return /* @__PURE__ */ a("button", { title: we, className: "ichip" + (Le ? " on" : ""), style: Le ? { background: h } : void 0, onClick: () => p({ ...e, spaceIcons: { ...e.spaceIcons ?? {}, [l]: "lu:" + we } }), children: /* @__PURE__ */ a(Oa, { size: 18 }) }, we);
                  }),
                  se ? /* @__PURE__ */ a("button", { className: "ichip on", style: { background: h }, title: z.slice(3), onClick: () => Ge(!0), children: /* @__PURE__ */ a(se, { size: 18 }) }) : null
                ] });
              })(),
              /* @__PURE__ */ a("button", { className: "ichip more", title: o.moreIcons, "aria-label": o.moreIcons, onClick: () => {
                nt(""), Ge(!0);
              }, children: (() => {
                const z = Ia("LayoutGrid") ?? Tt;
                return /* @__PURE__ */ a(z, { size: 16 });
              })() })
            ] }),
            Ga ? /* @__PURE__ */ r("div", { className: "iconpop", ref: ra, role: "dialog", onKeyDown: (z) => {
              z.key === "Escape" && Ge(!1);
            }, children: [
              /* @__PURE__ */ r("div", { className: "ipt", children: [
                /* @__PURE__ */ a("input", { autoFocus: !0, value: gt, onChange: (z) => nt(z.target.value), placeholder: o.iconSearch, "aria-label": o.iconSearch }),
                /* @__PURE__ */ a("button", { className: "lnk", onClick: () => Ge(!1), children: o.close })
              ] }),
              /* @__PURE__ */ a("div", { className: "ipg", children: jr.filter((z) => z.toLowerCase().includes(gt.trim().toLowerCase())).map((z) => {
                var se;
                const c = Ia(z);
                if (!c) return null;
                const F = (((se = e.spaceIcons) == null ? void 0 : se[l]) ?? "") === "lu:" + z;
                return /* @__PURE__ */ a("button", { title: z, className: F ? "on" : "", style: F ? { background: h } : void 0, onClick: () => {
                  p({ ...e, spaceIcons: { ...e.spaceIcons ?? {}, [l]: "lu:" + z } }), Ge(!1);
                }, children: /* @__PURE__ */ a(c, { size: 18 }) }, z);
              }) })
            ] }) : null
          ] }),
          /* @__PURE__ */ a("div", { className: "pgroup", children: /* @__PURE__ */ r("div", { className: "colorsgrid", children: [
            Ln.map((z) => /* @__PURE__ */ a("button", { className: "sw" + (h.toLowerCase() === z.toLowerCase() ? " on" : ""), style: { background: z }, "aria-label": z, onClick: () => p({ ...e, spaceColors: { ...e.spaceColors ?? {}, [l]: z } }) }, z)),
            (() => {
              const z = !Ln.some((c) => c.toLowerCase() === h.toLowerCase());
              return /* @__PURE__ */ r("label", { className: "swpick" + (z ? " on" : ""), style: z ? { background: h } : void 0, title: o.chooseColor, children: [
                /* @__PURE__ */ a(Hr, { size: 13 }),
                /* @__PURE__ */ a("input", { type: "color", value: /^#[0-9a-fA-F]{6}$/.test(h) ? h : "#8b5cf6", onChange: (c) => p({ ...e, spaceColors: { ...e.spaceColors ?? {}, [l]: c.target.value } }) })
              ] });
            })()
          ] }) }),
          (() => {
            var w, X, q;
            const z = ba.filter((Z) => (e.accounts[Z.key] ?? []).some((le) => le.space === l)).map((Z) => Z.key), c = z.find((Z) => Z === _a) ?? z[0];
            if (!c) return /* @__PURE__ */ r("div", { className: "focus", children: [
              /* @__PURE__ */ a("span", { className: "flab", children: o.focusTitle }),
              /* @__PURE__ */ a("small", { children: o.focusNone })
            ] });
            const F = Rn(c, y), se = (X = (w = e.focus) == null ? void 0 : w[l]) == null ? void 0 : X[c], oe = se ?? F, xe = (Z, le) => {
              const Fe = { ...e.focus ?? {} }, $e = { ...Fe[l] ?? {} };
              le === null || le.trim() === "" || le === Rn(Z, y) ? delete $e[Z] : $e[Z] = le, Object.keys($e).length ? Fe[l] = $e : delete Fe[l], p({ ...e, focus: Fe });
            }, we = !0, Oa = z.map((Z) => {
              var Fe, $e;
              const le = ba.find((Za) => Za.key === Z);
              return /* @__PURE__ */ r("button", { className: "fchip" + (Z === c ? " on" : ""), title: le.name, "aria-label": le.name, onClick: () => Ta(Z), children: [
                /* @__PURE__ */ a(le.Icon, { size: 14 }),
                ($e = (Fe = e.focus) == null ? void 0 : Fe[l]) != null && $e[Z] ? /* @__PURE__ */ a("i", {}) : null
              ] }, Z);
            }), Le = /* @__PURE__ */ r("button", { className: "freset", disabled: se === void 0, onClick: () => xe(c, null), children: [
              /* @__PURE__ */ a(Yt, { size: 11 }),
              o.focusReset
            ] }), m = /* @__PURE__ */ a("textarea", { value: oe, maxLength: 800, spellCheck: !1, "aria-label": o.focusTitle, onChange: (Z) => xe(c, Z.target.value) }, l + c);
            return we ? /* @__PURE__ */ r("div", { className: "focus vert", children: [
              /* @__PURE__ */ a("div", { className: "fcol", children: Oa }),
              /* @__PURE__ */ r("div", { className: "fmain", children: [
                /* @__PURE__ */ r("div", { className: "frow", children: [
                  /* @__PURE__ */ a("span", { className: "flab", children: o.focusTitle }),
                  /* @__PURE__ */ a("span", { className: "fname", children: (q = ba.find((Z) => Z.key === c)) == null ? void 0 : q.name }),
                  Le
                ] }),
                m
              ] })
            ] }) : /* @__PURE__ */ r("div", { className: "focus", children: [
              /* @__PURE__ */ r("div", { className: "frow", children: [
                /* @__PURE__ */ a("span", { className: "flab", children: o.focusTitle }),
                Oa,
                Le
              ] }),
              m
            ] });
          })()
        ] });
      })() : null,
      (() => {
        const l = (c) => ie === Pe || (e.accounts[c] ?? []).some((F) => F.space === ie), k = (c) => ie + "::" + c, h = ie === Pe ? [] : ba.filter((c) => !l(c.key)), M = h.filter((c) => !ye[k(c.key)]), z = [...ba.filter((c) => l(c.key)), ...h.filter((c) => ye[k(c.key)])];
        return /* @__PURE__ */ r(ea, { children: [
          z.map(({ key: c, name: F, color: se, Icon: oe }, xe) => {
            const we = o.apps[c] ?? "", Le = (e.accounts[c] ?? []).filter((m) => ie === Pe || m.space === ie);
            return /* @__PURE__ */ r("div", { className: "card" + (Le.length ? "" : " empty") + (Le.some((m) => m.id === Da || m.id === Te || m.id === Ba || m.id === ka || m.id === Be) ? " up" : ""), style: { "--i": xe }, children: [
              /* @__PURE__ */ r("div", { className: "head", children: [
                /* @__PURE__ */ a("div", { className: "tile", style: { background: se + "26", color: se }, children: /* @__PURE__ */ a(oe, { size: 22 }) }),
                /* @__PURE__ */ r("div", { children: [
                  /* @__PURE__ */ a("b", { children: c === "folder" ? o.folderName : F }),
                  /* @__PURE__ */ a("span", { children: we })
                ] }),
                /* @__PURE__ */ a("span", { className: "count", children: Le.length }),
                ie !== Pe && Le.length === 0 ? /* @__PURE__ */ a("button", { type: "button", className: "ib collapseapp", title: o.hideUnused, "aria-label": o.hideUnused, onClick: () => De(k(c)), children: "×" }) : null
              ] }),
              Le.length === 0 ? /* @__PURE__ */ a("div", { className: "acc ghost", "aria-hidden": "true", children: /* @__PURE__ */ a("div", { className: "av", children: " " }) }) : null,
              Le.map((m) => /* @__PURE__ */ r("div", { className: "acc" + (m.enabled ? "" : " off"), children: [
                (() => {
                  const w = Me(c, m), X = w.text === o.stBusy || !!R[m.id];
                  return /* @__PURE__ */ r("button", { type: "button", className: "av", style: { background: yt(e, m.space) }, "aria-label": o.avStatus, title: w.text, onClick: () => {
                    Ya(null), Je(Da === m.id ? null : m.id);
                  }, children: [
                    Ur(m.label),
                    /* @__PURE__ */ a("i", { className: "sdot " + (X ? "warn" : m.enabled ? w.dot : "none") + (X ? " busy" : "") })
                  ] });
                })(),
                Da === m.id ? (() => {
                  var Z;
                  const w = Me(c, m), q = w.text === o.stBusy || !!R[m.id] ? { ...w, dot: "warn", text: o.stBusy, title: void 0, href: void 0 } : w;
                  return /* @__PURE__ */ r("div", { className: "avpop", children: [
                    /* @__PURE__ */ a("input", { className: "l", style: { width: "100%", boxSizing: "border-box", fontWeight: 700, fontSize: 13 }, title: m.label, value: m.label, onChange: (le) => _e(c, m.id, { label: le.target.value }) }),
                    /* @__PURE__ */ r("div", { className: "r", children: [
                      m.space,
                      (Z = j[m.id]) != null && Z.team ? " · " + j[m.id].team : ""
                    ] }),
                    /* @__PURE__ */ r("div", { className: "r " + (m.enabled ? q.dot : ""), children: [
                      /* @__PURE__ */ a("i", {}),
                      q.href ? /* @__PURE__ */ a("a", { href: q.href, target: "_blank", rel: "noopener noreferrer", style: { color: "inherit", textDecoration: "underline" }, children: q.text }) : q.text
                    ] }),
                    q.title ? /* @__PURE__ */ a("div", { className: "r", style: { wordBreak: "break-word" }, children: q.title }) : null
                  ] });
                })() : null,
                Te === m.id ? /* @__PURE__ */ a("div", { className: "fpop", children: (() => {
                  const w = Qa(m.id), X = (q) => {
                    var Z;
                    return ke(m.id, { mode: q, days: q === "weekly" ? (Z = w.days) != null && Z.length ? w.days : [1] : w.days });
                  };
                  return /* @__PURE__ */ r("div", { className: "fq", style: { borderTop: 0, marginTop: 0, paddingTop: 0 }, children: [
                    /* @__PURE__ */ r("h5", { children: [
                      "⏱ ",
                      o.freqTitle.replace("{app}", F)
                    ] }),
                    /* @__PURE__ */ r("label", { children: [
                      /* @__PURE__ */ a("input", { type: "radio", name: "f" + m.id, checked: w.mode === "every", onChange: () => X("every") }),
                      o.freqEvery
                    ] }),
                    /* @__PURE__ */ r("label", { children: [
                      /* @__PURE__ */ a("input", { type: "radio", name: "f" + m.id, checked: w.mode === "weekly", onChange: () => X("weekly") }),
                      o.freqWeekly
                    ] }),
                    w.mode === "weekly" ? /* @__PURE__ */ a("div", { className: "days", children: [1, 2, 3, 4, 5, 6, 7].map((q) => {
                      var Z;
                      return /* @__PURE__ */ a("button", { type: "button", className: (Z = w.days) != null && Z.includes(q) ? "on" : "", onClick: () => {
                        var Fe, $e;
                        const le = (Fe = w.days) == null ? void 0 : Fe.includes(q);
                        le && ((($e = w.days) == null ? void 0 : $e.length) ?? 0) === 1 || ke(m.id, { mode: "weekly", days: le ? (w.days ?? []).filter((Za) => Za !== q) : [...w.days ?? [], q].sort((Za, wt) => Za - wt) });
                      }, children: It(q) }, q);
                    }) }) : null,
                    /* @__PURE__ */ r("label", { children: [
                      /* @__PURE__ */ a("input", { type: "radio", name: "f" + m.id, checked: w.mode === "off", onChange: () => X("off") }),
                      o.freqOff
                    ] }),
                    /* @__PURE__ */ a("p", { children: o.freqHint })
                  ] });
                })() }) : null,
                Ba === m.id ? /* @__PURE__ */ a("div", { className: "fpop orgpop", children: (() => {
                  const w = m.orgFilter ?? { mode: "exclude", orgs: [] }, X = (q) => _e(c, m.id, { orgFilter: { ...w, ...q } });
                  return /* @__PURE__ */ r("div", { className: "fq", style: { borderTop: 0, marginTop: 0, paddingTop: 0 }, children: [
                    /* @__PURE__ */ r("h5", { children: [
                      "🏢 ",
                      o.ghOrgTitle
                    ] }),
                    /* @__PURE__ */ r("label", { children: [
                      /* @__PURE__ */ a("input", { type: "radio", name: "o" + m.id, checked: w.mode === "exclude", onChange: () => X({ mode: "exclude" }) }),
                      o.ghOrgExclude
                    ] }),
                    /* @__PURE__ */ r("label", { children: [
                      /* @__PURE__ */ a("input", { type: "radio", name: "o" + m.id, checked: w.mode === "include", onChange: () => X({ mode: "include" }) }),
                      o.ghOrgInclude
                    ] }),
                    /* @__PURE__ */ a("input", { className: "orginput", style: { width: "100%", boxSizing: "border-box" }, placeholder: o.ghOrgPh, defaultValue: w.orgs.join(", "), onChange: (q) => qa(c, m.id, "orgFilter", { orgs: q.target.value.split(",").map((Z) => Z.trim()).filter(Boolean) }) }),
                    /* @__PURE__ */ a("p", { children: o.ghOrgHint })
                  ] });
                })() }) : null,
                Be === m.id && c === "web" ? /* @__PURE__ */ a("div", { className: "fpop orgpop", children: (() => {
                  const w = m.web ?? { mode: "free", sites: [], block: [] }, X = (Z) => {
                    var le;
                    return _e(c, m.id, { web: { ...w, ...((le = (A.current.accounts[c] ?? []).find((Fe) => Fe.id === m.id)) == null ? void 0 : le.web) ?? {}, ...Z } });
                  }, q = (Z) => Z.split(",").map((le) => le.trim()).filter(Boolean);
                  return /* @__PURE__ */ r("div", { className: "fq", style: { borderTop: 0, marginTop: 0, paddingTop: 0 }, children: [
                    /* @__PURE__ */ a("h5", { children: o.webTitle }),
                    /* @__PURE__ */ r("label", { children: [
                      /* @__PURE__ */ a("input", { type: "radio", name: "w" + m.id, checked: w.mode !== "sites", onChange: () => X({ mode: "free" }) }),
                      o.webFree
                    ] }),
                    w.mode !== "sites" ? /* @__PURE__ */ a("input", { className: "orginput", style: { width: "100%", boxSizing: "border-box" }, placeholder: o.webBlockPh, defaultValue: w.block.join(", "), onChange: (Z) => qa(c, m.id, "web", { block: q(Z.target.value) }) }, "b") : null,
                    /* @__PURE__ */ r("label", { children: [
                      /* @__PURE__ */ a("input", { type: "radio", name: "w" + m.id, checked: w.mode === "sites", onChange: () => X({ mode: "sites" }) }),
                      o.webSites
                    ] }),
                    w.mode === "sites" ? /* @__PURE__ */ a("input", { className: "orginput", style: { width: "100%", boxSizing: "border-box" }, placeholder: o.webSitesPh, defaultValue: w.sites.join(", "), onChange: (Z) => qa(c, m.id, "web", { sites: q(Z.target.value) }) }, "s") : null,
                    /* @__PURE__ */ a("p", { children: o.webHint })
                  ] });
                })() }) : null,
                Be === m.id && ["folder", "claudecode", "kiro"].includes(c) ? /* @__PURE__ */ a("div", { className: "fpop orgpop", children: (() => {
                  const w = m.patterns ?? { include: [], exclude: [] }, X = (q) => q.split(",").map((Z) => Z.trim()).filter(Boolean);
                  return /* @__PURE__ */ r("div", { className: "fq", style: { borderTop: 0, marginTop: 0, paddingTop: 0 }, children: [
                    /* @__PURE__ */ a("h5", { children: o.patTitle }),
                    /* @__PURE__ */ a("input", { className: "orginput", style: { width: "100%", boxSizing: "border-box" }, placeholder: o.patInclude, defaultValue: w.include.join(", "), onChange: (q) => qa(c, m.id, "patterns", { include: X(q.target.value) }) }),
                    /* @__PURE__ */ a("input", { className: "orginput", style: { width: "100%", boxSizing: "border-box" }, placeholder: o.patExclude, defaultValue: w.exclude.join(", "), onChange: (q) => qa(c, m.id, "patterns", { exclude: X(q.target.value) }) }),
                    /* @__PURE__ */ a("p", { children: o.patHint })
                  ] });
                })() }) : null,
                ka === m.id ? /* @__PURE__ */ a("div", { className: "fpop orgpop", children: (() => {
                  const w = m.companyScope ?? "profile", X = (q) => _e(c, m.id, { companyScope: q });
                  return /* @__PURE__ */ r("div", { className: "fq", style: { borderTop: 0, marginTop: 0, paddingTop: 0 }, children: [
                    /* @__PURE__ */ r("h5", { children: [
                      "🏛 ",
                      o.liCoTitle
                    ] }),
                    /* @__PURE__ */ r("label", { children: [
                      /* @__PURE__ */ a("input", { type: "radio", name: "c" + m.id, checked: w === "profile", onChange: () => X("profile") }),
                      o.liCoProfile
                    ] }),
                    /* @__PURE__ */ r("label", { children: [
                      /* @__PURE__ */ a("input", { type: "radio", name: "c" + m.id, checked: w === "both", onChange: () => X("both") }),
                      o.liCoBoth
                    ] }),
                    /* @__PURE__ */ r("label", { children: [
                      /* @__PURE__ */ a("input", { type: "radio", name: "c" + m.id, checked: w === "company", onChange: () => X("company") }),
                      o.liCoOnly
                    ] }),
                    w !== "profile" ? /* @__PURE__ */ a("input", { className: "orginput", style: { width: "100%", boxSizing: "border-box" }, placeholder: o.liCoPh, defaultValue: m.companyPage ?? "", onBlur: (q) => _e(c, m.id, { companyPage: q.target.value.trim() }) }) : null,
                    /* @__PURE__ */ a("p", { children: o.liCoHint })
                  ] });
                })() }) : null,
                /* @__PURE__ */ r("div", { className: "accinfo", children: [
                  /* @__PURE__ */ a("span", { className: "nm", title: m.label, children: m.label }),
                  ie === Pe ? /* @__PURE__ */ a("select", { value: m.space, onChange: (w) => _e(c, m.id, { space: w.target.value }), children: e.spaces.map((w) => /* @__PURE__ */ a("option", { children: w }, w)) }) : null
                ] }),
                /* @__PURE__ */ r("div", { className: "acctools", children: [
                  (() => {
                    let w = !1, X = o.lnkSync, q = () => {
                    };
                    return Ja.includes(c) ? (w = !!j[m.id], q = () => void va(m.id)) : Ut.includes(c) ? (w = !Ke && (!!re[m.id] || !!j[m.id]), X = o.secVerify, q = () => void at(m.id)) : c !== "drive" && Tn(m.method) && (w = !0, X = o.stCheck, q = () => void wa(c, F, m)), /* @__PURE__ */ a("button", { className: "ib" + (R[m.id] ? " spin" : ""), title: X, "aria-label": X, disabled: !w, style: w ? void 0 : { opacity: 0.3, cursor: "default" }, onClick: q, children: /* @__PURE__ */ a(hr, { size: 14 }) });
                  })(),
                  /* @__PURE__ */ a("button", { className: "ib" + (m.enabled && !["web", "folder", "claudecode", "kiro"].includes(c) && ["none", "bad"].includes(Me(c, m).dot) && !R[m.id] ? " need" : ""), title: o.lnkGo, "aria-label": o.lnkGo, onClick: () => void Qe([{ key: c, name: F, a: m }]), children: /* @__PURE__ */ a(jt, { size: 14 }) }),
                  (() => {
                    const w = Ia("Clock"), X = Qa(m.id);
                    return w ? /* @__PURE__ */ a("button", { className: "ib fbtn" + (X.mode !== "every" ? " act" : ""), title: o.freqTitle.replace("{app}", F), "aria-label": o.freqTitle.replace("{app}", F), onClick: () => {
                      Je(null), Ya(Te === m.id ? null : m.id);
                    }, children: /* @__PURE__ */ a(w, { size: 15 }) }) : null;
                  })(),
                  c === "github" ? (() => {
                    var q;
                    const w = Ia("Building2"), X = !!((q = m.orgFilter) != null && q.orgs.length);
                    return w ? /* @__PURE__ */ a("button", { className: "ib orgbtn" + (X ? " act" : ""), title: o.ghOrgTitle, "aria-label": o.ghOrgTitle, onClick: () => {
                      Je(null), Ee(Ba === m.id ? null : m.id);
                    }, children: /* @__PURE__ */ a(w, { size: 15 }) }) : null;
                  })() : null,
                  c === "web" || ["folder", "claudecode", "kiro"].includes(c) ? (() => {
                    var Z, le, Fe, $e;
                    const w = Ia(c === "web" ? "SlidersHorizontal" : "Filter"), X = c === "web" ? ((Z = m.web) == null ? void 0 : Z.mode) === "sites" || !!((le = m.web) != null && le.block.length) : !!((Fe = m.patterns) != null && Fe.include.length || ($e = m.patterns) != null && $e.exclude.length), q = c === "web" ? o.webTitle : o.patTitle;
                    return w ? /* @__PURE__ */ a("button", { className: "ib setbtn" + (X ? " act" : ""), title: q, "aria-label": q, onClick: () => {
                      Je(null), ht(Be === m.id ? null : m.id);
                    }, children: /* @__PURE__ */ a(w, { size: 15 }) }) : null;
                  })() : null,
                  c === "linkedin" ? (() => {
                    const w = Ia("Landmark"), X = (m.companyScope ?? "profile") !== "profile";
                    return w ? /* @__PURE__ */ a("button", { className: "ib cobtn" + (X ? " act" : ""), title: o.liCoTitle, "aria-label": o.liCoTitle, onClick: () => {
                      Je(null), Xe(ka === m.id ? null : m.id);
                    }, children: /* @__PURE__ */ a(w, { size: 15 }) }) : null;
                  })() : null,
                  /* @__PURE__ */ a("button", { className: "ib", title: m.enabled ? o.pause : o.resume, onClick: () => _e(c, m.id, { enabled: !m.enabled }), children: m.enabled ? /* @__PURE__ */ a(gr, { size: 15 }) : /* @__PURE__ */ a(br, { size: 15 }) }),
                  /* @__PURE__ */ a("button", { className: "ib", title: o.remove, onClick: () => {
                    (j[m.id] || re[m.id]) && ge("disconnect", { accountId: m.id, app: c }), d(c, m.id);
                  }, children: /* @__PURE__ */ a(An, { size: 15 }) })
                ] })
              ] }, m.id)),
              c === "calendar" && Le.some((m) => {
                var w, X;
                return m.enabled && (((w = j[m.id]) == null ? void 0 : w.mode) === "secret" || re[m.id] && !((X = j[m.id]) != null && X.mode));
              }) ? /* @__PURE__ */ a("div", { className: "r icalnote", style: { fontSize: 11, color: "var(--muted)", padding: "4px 2px" }, children: o.icalNote }) : null,
              Ut.includes(c) ? Le.filter((m) => Ce[m.id]).map((m) => /* @__PURE__ */ r("div", { className: "linkform", children: [
                /* @__PURE__ */ a("small", { children: c === "gmail" ? o.secGmail : o.secCal }),
                /* @__PURE__ */ a("div", { className: "lf2", style: { justifyContent: "flex-start", flexWrap: "wrap" }, children: c === "gmail" ? /* @__PURE__ */ a("a", { className: "lnk", href: "https://myaccount.google.com/apppasswords", target: "_blank", rel: "noopener noreferrer", children: o.secLinkApp }) : /* @__PURE__ */ a("a", { className: "lnk", href: "https://calendar.google.com/calendar/u/0/r/settings", target: "_blank", rel: "noopener noreferrer", children: o.secLinkCal }) }),
                /* @__PURE__ */ a("input", { type: "password", value: ca[m.id] ?? "", onChange: (w) => fa({ ...ca, [m.id]: w.target.value }), placeholder: c === "gmail" ? o.secPhGmail : o.secPhCal, autoComplete: "new-password", spellCheck: !1 }),
                /* @__PURE__ */ r("div", { className: "lf2", children: [
                  /* @__PURE__ */ a("small", { children: o.secGuide }),
                  /* @__PURE__ */ r("span", { style: { display: "flex", gap: 6, flex: "none" }, children: [
                    /* @__PURE__ */ a("button", { className: "talk", type: "button", onClick: () => Ne(c, F, m), children: o.secAsk }),
                    /* @__PURE__ */ a("button", { className: "talk", type: "button", disabled: Ke || !(ca[m.id] ?? "").trim(), onClick: () => void tt(m.id), children: o.secSave })
                  ] })
                ] }),
                $ ? /* @__PURE__ */ a("em", { children: $ }) : null
              ] }, "s" + m.id)) : null,
              Ja.includes(c) ? Le.filter((m) => Ua === m.id && !j[m.id]).map((m) => /* @__PURE__ */ r("form", { className: "linkform", autoComplete: "off", onSubmit: (w) => {
                w.preventDefault(), Re(m.id, c);
              }, children: [
                c === "gmail" ? V[m.space] ? null : /* @__PURE__ */ r(ea, { children: [
                  /* @__PURE__ */ r("small", { children: [
                    o.gHow,
                    " ",
                    /* @__PURE__ */ a("a", { href: "https://console.cloud.google.com/apis/credentials", target: "_blank", rel: "noopener noreferrer", children: "console.cloud.google.com" })
                  ] }),
                  /* @__PURE__ */ a("input", { value: Se.id, onChange: (w) => Ve({ ...Se, id: w.target.value }), placeholder: o.gId, spellCheck: !1 }),
                  /* @__PURE__ */ a("input", { type: "password", value: Se.secret, onChange: (w) => Ve({ ...Se, secret: w.target.value }), placeholder: o.gSecret, autoComplete: "new-password", spellCheck: !1 })
                ] }) : /* @__PURE__ */ r(ea, { children: [
                  /* @__PURE__ */ a("input", { value: me.url, onChange: (w) => fe({ ...me, url: w.target.value }), placeholder: o.lnkUrl, spellCheck: !1 }),
                  /* @__PURE__ */ a("input", { type: "password", value: me.token, onChange: (w) => fe({ ...me, token: w.target.value }), placeholder: o.lnkToken, autoComplete: "new-password", spellCheck: !1 })
                ] }),
                /* @__PURE__ */ r("div", { className: "lf2", children: [
                  /* @__PURE__ */ a("small", { children: ee === "file" ? o.lnkWeak : c === "gmail" ? "" : o.lnkSafe }),
                  /* @__PURE__ */ r("button", { className: "talk", disabled: Ke || (c === "gmail" ? !V[m.space] && (!Se.id || !Se.secret) : !me.url || !me.token), type: "submit", children: [
                    /* @__PURE__ */ a(jt, { size: 13 }),
                    " ",
                    c === "gmail" ? o.gSign : o.lnkGo
                  ] })
                ] }),
                $ ? /* @__PURE__ */ a("em", { children: $ }) : null,
                da === m.id ? /* @__PURE__ */ a("em", { style: { color: "var(--muted)" }, children: o.gWait }) : null
              ] }, "f" + m.id)) : null,
              /* @__PURE__ */ r("div", { className: "add", children: [
                /* @__PURE__ */ a(
                  "input",
                  {
                    value: oa[c] ?? "",
                    onChange: (m) => je({ ...oa, [c]: m.target.value }),
                    onKeyDown: (m) => m.key === "Enter" && ya(c),
                    placeholder: Y[c] ?? (c === "folder" ? o.folderPh : c === "web" ? o.webPh : Ze ? o.addTo(Ze) : o.createFirst)
                  }
                ),
                /* @__PURE__ */ a("button", { className: "ib", style: { background: se, color: "#fff" }, title: o.add, onClick: () => ya(c), children: /* @__PURE__ */ a(Tt, { size: 16 }) })
              ] })
            ] }, c);
          }),
          M.length ? /* @__PURE__ */ a("div", { className: "unusedrow", children: M.map(({ key: c, name: F, color: se, Icon: oe }) => /* @__PURE__ */ a("button", { type: "button", className: "unusedchip", title: F, "aria-label": F, style: { "--c": se }, onClick: () => Ie(k(c)), children: /* @__PURE__ */ a(oe, { size: 18 }) }, c)) }) : null
        ] });
      })()
    ] }, ie)
  ] });
}
function li(e, p, u, C, o, y) {
  const G = Math.max(1, Math.floor(e / C)), _ = Math.max(1, Math.floor(p / C)), S = new Uint8Array(G * _).fill(1), j = o / 2 + y;
  for (let x = 0; x < _; x++)
    for (let ee = 0; ee < G; ee++) {
      const de = ee * C + C / 2, V = x * C + C / 2;
      if (de - o / 2 < 0 || V - o / 2 < 0 || de + o / 2 > e || V + o / 2 > p) {
        S[x * G + ee] = 0;
        continue;
      }
      for (const ue of u)
        if (de > ue.l - j && de < ue.r + j && V > ue.t - j && V < ue.b + j) {
          S[x * G + ee] = 0;
          break;
        }
    }
  return { cols: G, rows: _, cell: C, free: S };
}
const $a = (e, p, u) => u * e.cols + p, sa = (e, p, u) => [
  Math.max(0, Math.min(e.cols - 1, Math.floor(p / e.cell))),
  Math.max(0, Math.min(e.rows - 1, Math.floor(u / e.cell)))
], ga = (e, p) => [p[0] * e.cell + e.cell / 2, p[1] * e.cell + e.cell / 2];
function st(e, p) {
  if (e.free[$a(e, p[0], p[1])]) return p;
  const u = Math.max(e.cols, e.rows);
  for (let C = 1; C < u; C++) {
    let o = null, y = 1 / 0;
    for (let G = -C; G <= C; G++)
      for (let _ = -C; _ <= C; _++) {
        if (Math.max(Math.abs(_), Math.abs(G)) !== C) continue;
        const S = p[0] + _, j = p[1] + G;
        if (S < 0 || j < 0 || S >= e.cols || j >= e.rows || !e.free[$a(e, S, j)]) continue;
        const x = _ * _ + G * G;
        x < y && (y = x, o = [S, j]);
      }
    if (o) return o;
  }
  return null;
}
const ci = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
function Xa(e, p) {
  const u = new Int32Array(e.cols * e.rows).fill(-1), C = new Int32Array(e.cols * e.rows).fill(-1), o = [$a(e, p[0], p[1])];
  u[o[0]] = 0;
  for (let y = 0; y < o.length; y++) {
    const G = o[y], _ = G % e.cols, S = G / e.cols | 0;
    for (const [j, x] of ci) {
      const ee = _ + j, de = S + x;
      if (ee < 0 || de < 0 || ee >= e.cols || de >= e.rows) continue;
      const V = $a(e, ee, de);
      !e.free[V] || u[V] !== -1 || j !== 0 && x !== 0 && (!e.free[$a(e, _ + j, S)] || !e.free[$a(e, _, S + x)]) || (u[V] = u[G] + 1, C[V] = G, o.push(V));
    }
  }
  return { dist: u, prev: C };
}
function lt(e, p, u) {
  const C = [];
  let o = $a(e, u[0], u[1]);
  for (; o !== -1; )
    C.push([o % e.cols, o / e.cols | 0]), o = p[o];
  return C.reverse();
}
function di(e, p, u) {
  const C = ga(e, p), o = ga(e, u), y = Math.max(1, Math.ceil(Math.hypot(o[0] - C[0], o[1] - C[1]) / (e.cell / 2)));
  for (let G = 0; G <= y; G++) {
    const _ = C[0] + (o[0] - C[0]) * G / y, S = C[1] + (o[1] - C[1]) * G / y, j = sa(e, _, S);
    if (!e.free[$a(e, j[0], j[1])]) return !1;
  }
  return !0;
}
function ct(e, p) {
  if (p.length <= 2) return p;
  const u = [p[0]];
  let C = 0;
  for (let o = 2; o < p.length; o++)
    di(e, p[C], p[o]) || (u.push(p[o - 1]), C = o - 1);
  return u.push(p[p.length - 1]), u;
}
function dt(e, p, u, C, o = 1 / 0) {
  const y = [];
  for (let _ = 0; _ < p.length; _++) p[_] >= C && p[_] <= o && y.push(_);
  if (!y.length) return null;
  const G = y[Math.floor(u() * y.length)];
  return [G % e.cols, G / e.cols | 0];
}
const jn = {
  un: 1,
  una: 1,
  uno: 1,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  eleven: 11,
  twelve: 12,
  due: 2,
  tre: 3,
  quattro: 4,
  cinque: 5,
  sei: 6,
  sette: 7,
  otto: 8,
  nove: 9,
  dieci: 10,
  dos: 2,
  tres: 3,
  cuatro: 4,
  cinco: 5,
  siete: 7,
  ocho: 8,
  nueve: 9,
  diez: 10,
  deux: 2,
  trois: 3,
  quatre: 4,
  cinq: 5,
  sept: 7,
  huit: 8,
  neuf: 9,
  dix: 10,
  ein: 1,
  eine: 1,
  einen: 1,
  zwei: 2,
  drei: 3,
  vier: 4,
  funf: 5,
  sechs: 6,
  sieben: 7,
  acht: 8,
  neun: 9,
  zehn: 10,
  dois: 2,
  duas: 2,
  seis: 6,
  sete: 7,
  oito: 8,
  dez: 10
}, _n = {
  domenica: 0,
  lunedi: 1,
  martedi: 2,
  mercoledi: 3,
  giovedi: 4,
  venerdi: 5,
  sabato: 6,
  sunday: 0,
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
  domingo: 0,
  lunes: 1,
  martes: 2,
  miercoles: 3,
  jueves: 4,
  viernes: 5,
  dimanche: 0,
  lundi: 1,
  mardi: 2,
  mercredi: 3,
  jeudi: 4,
  vendredi: 5,
  samedi: 6,
  sonntag: 0,
  montag: 1,
  dienstag: 2,
  mittwoch: 3,
  donnerstag: 4,
  freitag: 5,
  samstag: 6,
  sonnabend: 6,
  segunda: 1,
  terca: 2,
  quarta: 3,
  quinta: 4,
  sexta: 5
}, Gn = {
  gennaio: 0,
  febbraio: 1,
  marzo: 2,
  aprile: 3,
  maggio: 4,
  giugno: 5,
  luglio: 6,
  agosto: 7,
  settembre: 8,
  ottobre: 9,
  novembre: 10,
  dicembre: 11,
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  december: 11,
  enero: 0,
  febrero: 1,
  mayo: 4,
  junio: 5,
  julio: 6,
  septiembre: 8,
  octubre: 9,
  noviembre: 10,
  diciembre: 11,
  janvier: 0,
  fevrier: 1,
  mars: 2,
  avril: 3,
  mai: 4,
  juin: 5,
  juillet: 6,
  aout: 7,
  decembre: 11,
  januar: 0,
  februar: 1,
  marz: 2,
  juni: 5,
  juli: 6,
  oktober: 9,
  dezember: 11,
  janeiro: 0,
  fevereiro: 1,
  abril: 3,
  maio: 4,
  junho: 5,
  julho: 6,
  setembro: 8,
  outubro: 9,
  dezembro: 11
}, Vt = (e) => Object.keys(e).sort((p, u) => u.length - p.length).join("|"), pi = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`, pt = (e, p) => new Date(e.getFullYear(), e.getMonth(), e.getDate() + p), ui = (e) => e.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "");
function Wn(e, p, u = /* @__PURE__ */ new Date()) {
  const C = e.trim();
  let o = ui(C).toLowerCase();
  o.length !== C.length && (o = C.toLowerCase());
  const y = new Date(u.getFullYear(), u.getMonth(), u.getDate()), G = [];
  let _;
  const S = (x, ee) => {
    !x || _ || (_ = ee, G.push([x.index, x.index + x[0].length]));
  };
  if (S(/\b(?:dopodomani|day after tomorrow|pasado manana|apres-demain|apres demain|ubermorgen|depois de amanha)\b/.exec(o), pt(y, 2)), S(/\b(?:domani|tomorrow|manana|demain|morgen|amanha)\b/.exec(o), pt(y, 1)), !_) {
    const x = new RegExp(`\\b(?:tra|fra|in|dentro de|dans|daqui a|em|en)\\s+(\\d+|${Vt(jn)})\\s+(giorn[oi]|days?|dias?|jours?|tagen?|tage|settiman[ae]|weeks?|semanas?|semaines?|wochen?|mes(?:es|i|e)?|months?|mois|monat(?:e|en)?)\\b`).exec(o);
    if (x) {
      const ee = /^\d+$/.test(x[1]) ? Number(x[1]) : jn[x[1]] ?? 0, de = x[2];
      let V = y;
      /^(giorn|day|dia|jour|tag)/.test(de) ? V = pt(y, ee) : /^(settiman|week|seman|woche)/.test(de) ? V = pt(y, ee * 7) : V = new Date(y.getFullYear(), y.getMonth() + ee, y.getDate()), ee > 0 && S(x, V);
    }
  }
  if (S(/\b(?:next week|(?:la )?settimana prossima|(?:la )?prossima settimana|(?:la )?semana que viene|(?:la )?proxima semana|(?:la )?semaine prochaine|(?:die )?nachste woche|(?:na )?proxima semana)\b/.exec(o), pt(y, 7)), !_) {
    const x = new RegExp(`\\b(?:(?:next|prossimo|prossima|proximo|proxima|prochain|nachsten|kommenden)\\s+)?(${Vt(_n)})(?:-feira)?\\b`).exec(o);
    x && S(x, pt(y, (_n[x[1]] - y.getDay() + 7) % 7 || 7));
  }
  if (!_) {
    const x = new RegExp(`\\b(?:il|on the|on|the|el|le|am|dia|den)\\s+(\\d{1,2})(?:st|nd|rd|th|\\.)?(?:\\s+(?:of\\s+|de\\s+|di\\s+)?(${Vt(Gn)}))?\\b`).exec(o);
    if (x) {
      const ee = Number(x[1]);
      if (ee >= 1 && ee <= 31) {
        let de = y.getFullYear(), V = x[2] ? Gn[x[2]] : y.getMonth(), ue = new Date(de, V, ee);
        ue <= y && (ue = x[2] ? new Date(de + 1, V, ee) : new Date(de, V + 1, ee)), S(x, ue);
      }
    }
  }
  if (!_) {
    const x = /\b(\d{1,2})[/\-.](\d{1,2})(?:[/\-.](\d{2,4}))?\b/.exec(o);
    if (x) {
      const ee = Number(x[1]), de = Number(x[2]), [V, ue] = p.startsWith("en") ? [de, ee] : [ee, de];
      if (V >= 1 && V <= 31 && ue >= 1 && ue <= 12) {
        let re = x[3] ? x[3].length === 2 ? 2e3 + Number(x[3]) : Number(x[3]) : y.getFullYear(), la = new Date(re, ue - 1, V);
        !x[3] && la <= y && (la = new Date(re + 1, ue - 1, V)), S(x, la);
      }
    }
  }
  S(/\b(?:oggi|stasera|stanotte|today|tonight|hoy|esta noche|aujourd'?hui|ce soir|heute|hoje|esta noite)\b/.exec(o), y);
  let j = C;
  if (o.length === C.length) {
    const x = G.slice().sort((ee, de) => de[0] - ee[0]);
    for (const [ee, de] of x) j = j.slice(0, ee) + " " + j.slice(de);
  }
  return j = j.replace(/^\s*(?:ricordami|ricordarmi|ricorda(?:mi)?|remind me|recuerdame|recuérdame|recordame|rappelle[- ]moi|rappelez[- ]moi|erinnere mich|erinner mich|lembre[- ]me|me lembre)\b\s*/i, "").replace(/^\s*(?:che|di|to|that|of|about|que|de|d'|an|daran|dass|,)\s+/i, "").replace(/\s{2,}/g, " ").replace(/^[\s,;:–-]+|[\s,;:–-]+$/g, ""), j = j.replace(/^(?:che|di|to|that|que|de|dass)\s+/i, "").trim(), { due: _ ? pi(_) : void 0, text: j || C };
}
const mi = /\b(?:boh|non importa|quando vuoi|come vuoi|whenever|any ?time|no idea|doesn'?t matter|da igual|cuando quieras|peu importe|n'importe quand|egal|wann du willst|tanto faz|quando quiser)\b/i, $n = 28, hi = 28, Un = 58;
function gi({ roam: e = !1, gutter: p = !1 }) {
  var wn, Cn, Sn;
  const { cfg: u, addReminder: C, removeReminder: o } = Ft(), { t: y, lang: G, code: _ } = et(), { openChat: S } = en(), j = mt(), [x, ee] = B(!1), [de, V] = B(!1), [ue, re] = B([]), la = I(null), [Ce, za] = B(null), [qe, ta] = B(!1), [J, na] = B(!1), [ca, fa] = B(!1), [Se, Ve] = B(""), [da, xa] = B(null), [Ua, Ra] = B(null), me = I(null), fe = I(null), Ke = I(null), He = I([]), R = I(null), Ye = I({ x: 0, y: 0 }), ye = I(1), W = I(null), Ie = I([]), De = I(0), i = I(0), [$, D] = B(null), K = I(""), ge = I(!1), Re = I(null), pa = I(!1), [Qe, at] = B(!1), tt = I(0), Ne = I({ cfg: u, t: y, open: J });
  Ne.current = { cfg: u, t: y, open: J };
  const va = (u.reminders ?? []).filter((n) => n.status === "pending"), ua = St(), Ea = (u.reminders ?? []).filter((n) => n.status === "delivered" && n.deliveredAt === ua).length, oa = ((Cn = (wn = u.brief) == null ? void 0 : wn.generatedAt) == null ? void 0 : Cn.slice(0, 10)) === ua ? ((Sn = u.brief.reminders) == null ? void 0 : Sn.length) ?? 0 : 0, je = Math.max(Ea, oa), ie = I(0);
  ie.current = je;
  const Ze = I(e || p);
  Ze.current = e || p;
  const Va = I(p);
  Va.current = p;
  const [La, Ka] = B(!1), [Pa, Y] = B(null), [ya, _e] = B(0);
  ae(() => {
    let n = 0;
    try {
      const t = JSON.parse(localStorage.getItem("alba.chicks") || "null");
      t && t.d === ua && (n = t.n);
    } catch {
    }
    if (je > n) {
      try {
        localStorage.setItem("alba.chicks", JSON.stringify({ d: ua, n: je }));
      } catch {
      }
      Ka(!0);
      const t = setTimeout(() => {
        Ka(!1), _e(je);
      }, 2600);
      return () => clearTimeout(t);
    }
    _e(je);
  }, [je, ua]);
  const d = (n) => (/* @__PURE__ */ new Date(n + "T12:00:00")).toLocaleDateString(G, { weekday: "long", day: "numeric", month: "long" });
  ae(() => {
    if (!J) {
      xa(null);
      return;
    }
    const n = (s) => {
      me.current && !me.current.contains(s.target) && na(!1);
    }, t = (s) => {
      s.key === "Escape" && na(!1);
    };
    return document.addEventListener("mousedown", n), window.addEventListener("keydown", t), () => {
      document.removeEventListener("mousedown", n), window.removeEventListener("keydown", t);
    };
  }, [J]);
  const A = I({}), H = I(0);
  ae(() => {
    let n = !0;
    const t = () => {
      j.get("/apps/alba/api/task-state").then((g) => {
        n && g && typeof g == "object" && (A.current = g);
      }).catch(() => {
      });
    };
    t();
    const s = setInterval(t, 45e3);
    return () => {
      n = !1, clearInterval(s);
    };
  }, []), ae(() => {
    const n = window.__albaTeaserMs;
    let t, s;
    const g = () => {
      var ne;
      const { cfg: b, t: v } = Ne.current, N = St(), E = (te) => {
        var Ma;
        const ma = (Ma = A.current[te]) == null ? void 0 : Ma.status;
        return ma === "done" || ma === "dismissed";
      }, P = (b.tasks ?? []).filter((te) => te.status === "open" && !E(te.id) && (Date.parse(N) - Date.parse(te.firstSeen)) / 864e5 >= 3).length, L = (b.reminders ?? []).filter((te) => te.status === "pending").length, T = [...v.teasers], O = P > 0 && Date.now() - H.current > 2 * 36e5;
      O && T.push(v.teaseLate(P)), L > 0 && T.push(v.teasePending(L)), (((ne = b.brief) == null ? void 0 : ne.reminders) ?? []).length > 0 && T.push(v.teaseFresh);
      const pe = T.filter((te) => te !== K.current), be = pe[Math.floor(Math.random() * pe.length)] ?? T[0];
      return O && be === v.teaseLate(P) && (H.current = Date.now()), be;
    }, f = (b) => {
      t = setTimeout(() => {
        const v = document.activeElement, N = ge.current || v && (/INPUT|TEXTAREA|SELECT/.test(v.tagName) || v.isContentEditable) || !!document.querySelector(".bubble, .ppop, .dockpop");
        if (!Ne.current.open && !N && tt.current < 6) {
          const E = g();
          K.current = E, tt.current += 1, D(E), s = setTimeout(() => D(null), n || 7500);
        }
        f(n ? n * 2 : 7e4 + Math.random() * 5e4);
      }, b);
    };
    return f(n || 25e3), () => {
      clearTimeout(t), clearTimeout(s);
    };
  }, []), ae(() => {
    J && D(null);
  }, [J]), ae(() => {
    const n = () => {
      ge.current = !0;
    }, t = () => {
      ge.current = !1;
    }, s = (g) => {
      var v;
      const f = (v = me.current) == null ? void 0 : v.querySelector(".teaser");
      if (!f) return;
      const b = f.getBoundingClientRect();
      g.clientX >= b.left - 10 && g.clientX <= b.right + 10 && g.clientY >= b.top - 10 && g.clientY <= b.bottom + 10 && D(null);
    };
    return window.addEventListener("mousedown", n), window.addEventListener("mouseup", t), window.addEventListener("mousemove", s), () => {
      window.removeEventListener("mousedown", n), window.removeEventListener("mouseup", t), window.removeEventListener("mousemove", s);
    };
  }, []);
  const Q = () => {
    var t;
    const n = (t = me.current) == null ? void 0 : t.closest(".mb");
    return !n || !n.isConnected || n.clientWidth < 250 || n.clientHeight < 250 ? null : n;
  }, ze = () => {
    const n = Q();
    return { x: $n + Un / 2, y: (n ? n.clientHeight : 700) - hi - Un / 2 };
  }, qa = () => ({ x: $n, y: (Q() ? Q().clientHeight : 700) - 31 - 8.5 }), Aa = I({}), kt = () => {
    if (!Aa.current.hen && Ke.current) {
      const n = (t) => Ke.current.querySelector(t);
      Aa.current = { hen: n(".hen"), lf: n(".legfront"), lb: n(".legback"), head: n(".henhead") };
    }
    return Aa.current;
  }, Da = I(0), Je = I({ moving: !0, until: 0 }), Te = I(!1), Ya = I(null), Ba = I(null), Ee = I(null);
  I(null);
  const ka = I(null), Xe = I(null), Be = () => document.querySelector(".mb .scroll"), ht = (n) => {
    var t;
    return n.y - ((((t = Be()) == null ? void 0 : t.scrollTop) ?? 0) - n.sc0);
  }, [It, Qa] = B(!1), ke = I(null), Na = I(null), Me = I(null), wa = I(1), ja = I(0), _a = I(null), Ta = I(null), Ga = I(null), Ge = I(null), [gt, nt] = B(null), ra = I(0), bt = I(0), [Et, l] = B(!1), [k, h] = B(null), M = I(0), z = I(0), c = I(0), F = I(null), se = I(0), oe = I(0), xe = (n) => {
    n !== ye.current && (ye.current = n, Ke.current && (Ke.current.style.scale = n < 0 ? "-1 1" : "1 1"));
  }, we = () => {
    const n = Ya.current, t = Q();
    if (!n || !t) return;
    const s = R.current ?? ze(), g = t.clientWidth, f = n.offsetWidth, b = n.offsetHeight, v = Math.max(8, Math.min(g - f - 8, s.x + 34));
    let N = s.y - 36 - b;
    N < 8 && (N = s.y + 36), n.style.translate = `${v.toFixed(1)}px ${N.toFixed(1)}px`;
  }, Oa = () => {
    const n = Ba.current, t = Q();
    if (!n || !t) return;
    const s = t.clientWidth, g = t.clientHeight, f = R.current ?? ze(), b = n.offsetWidth, v = n.offsetHeight, N = Math.max(12, Math.min(s - b - 12, f.x - 36));
    let E = f.y - 29 - 14 - v, P = !1;
    E < 8 && (P = !0, E = f.y + 29 + 14, E + v > g - 8 && (E = Math.max(8, g - v - 8))), n.style.translate = `${N.toFixed(1)}px ${E.toFixed(1)}px`, n.style.setProperty("--tail", `${Math.max(16, Math.min(b - 30, f.x - N - 7))}px`), n.classList.toggle("below", P);
  }, Le = () => {
    const n = Na.current, t = Q(), s = Me.current;
    if (!n || !t || !s) return;
    const g = t.clientWidth, f = n.offsetWidth, b = n.offsetHeight, v = Math.max(8, Math.min(g - f - 8, s.x + 22));
    let N = s.y - 20 - b;
    const E = R.current;
    E && Math.abs(E.x - s.x) < 90 && Math.abs(E.y - s.y) < 60 && (N = Math.min(N, E.y - 42 - b)), N < 8 && (N = s.y + 16), n.style.translate = `${v.toFixed(1)}px ${N.toFixed(1)}px`;
  }, m = (n) => {
    var Ma;
    if (!fe.current || !fe.current.isConnected) {
      De.current = 0;
      return;
    }
    const t = Math.min(0.05, (n - i.current) / 1e3 || 0.016);
    i.current = n;
    const s = ze();
    R.current || (R.current = { ...s });
    const g = R.current, f = Ye.current, b = W.current;
    if (b) {
      const U = b.path[b.i], ve = U[0] - g.x, Ae = U[1] - g.y, he = Math.hypot(ve, Ae), ia = b.i === b.path.length - 1;
      if (he < (ia ? 2.5 : 16))
        b.i += 1, b.i >= b.path.length && (W.current = null, Te.current ? (Te.current = !1, Y("land"), setTimeout(() => Y((ce) => ce === "land" ? null : ce), 520)) : Y((ce) => ce === "walk" || ce === "peck1" || ce === "look1" ? null : ce));
      else {
        let ce = ia ? b.speed * Math.min(1, he / 60 + 0.12) : b.speed;
        !Te.current && ce < 88 && (ce *= 0.78 + 0.44 * Math.abs(Math.sin(Da.current)));
        const ha = b.path[b.path.length - 1];
        if (!Te.current && b.speed < 88 && Math.hypot(ha[0] - g.x, ha[1] - g.y) > 55) {
          const We = Je.current;
          if (n > We.until)
            if (We.moving = !We.moving, We.until = n + (We.moving ? 700 + Math.random() * 900 : 320 + Math.random() * 520), We.moving) Y("walk");
            else {
              const Sa = Math.random();
              Y(Sa < 0.7 ? "peck1" : "look1");
            }
          We.moving || (ce = 0);
        }
        const Ca = 1 - Math.exp(-t * (Te.current ? 2.8 : 3.4));
        f.x += (ve / he * ce - f.x) * Ca, f.y += (Ae / he * ce - f.y) * Ca;
      }
    } else {
      const U = 1 - Math.exp(-t * 5);
      if (f.x -= f.x * U, f.y -= f.y * U, !Ze.current && !Te.current) {
        const ve = s.x - g.x, Ae = s.y - g.y;
        if (Math.hypot(ve, Ae) < 14) {
          const he = 1 - Math.exp(-t * 6);
          g.x += ve * he, g.y += Ae * he;
        }
      }
    }
    g.x += f.x * t, g.y += f.y * t;
    const v = Math.hypot(f.x, f.y);
    Math.abs(f.x) > 7 && xe(f.x >= 0 ? 1 : -1), fe.current && (fe.current.style.translate = `${(g.x - s.x).toFixed(2)}px ${(g.y - s.y).toFixed(2)}px`);
    const N = kt(), E = v > 88;
    if (!Te.current && N.hen) {
      const U = Math.min(1, v / 20);
      Da.current += v * t / (E ? 20 : 10.5) * Math.PI;
      const ve = Da.current, Ae = (he, ia, ce) => {
        he && (he.style[ia] = ce);
      };
      if (U > 0.02 || w.current) {
        const he = (ve / Math.PI % 1 + 1) % 1, ia = (Sa) => 1 - (1 - Sa) ** 3, ce = (he < 0.3 ? -3.4 + 7.6 * ia(he / 0.3) : 4.2 - 7.6 * ((he - 0.3) / 0.7)) * U, ha = (he < 0.3 ? 1.8 * Math.sin(Math.PI * he / 0.3) : 0) * U, Ca = E ? 6.5 : 2.4;
        Ae(N.hen, "translate", `0 ${(-Math.abs(Math.sin(ve)) * Ca * U).toFixed(2)}px`), Ae(N.hen, "rotate", `${((E ? 5 : 2.2) * U).toFixed(2)}deg`);
        const We = (E ? 48 : 40) * U;
        Ae(N.lf, "rotate", `${(Math.sin(ve) * We).toFixed(1)}deg`), Ae(N.lb, "rotate", `${(-Math.sin(ve) * We).toFixed(1)}deg`), N.lf && (N.lf.style.translate = `0 ${(-Math.max(0, Math.cos(ve)) * 2.2 * U).toFixed(2)}px`), N.lb && (N.lb.style.translate = `0 ${(-Math.max(0, -Math.cos(ve)) * 2.2 * U).toFixed(2)}px`), Ae(N.head, "translate", `${ce.toFixed(2)}px ${ha.toFixed(2)}px`), w.current = U > 0.02;
      }
    }
    E && !Te.current ? X.current || (X.current = !0, Y("run")) : X.current && v < 66 && (X.current = !1, Y((U) => U === "run" ? "walk" : U));
    const P = Ie.current, L = Math.min(Z.current, 6), T = v > 8 ? f.x / v : ye.current, O = v > 8 ? f.y / v : 0, pe = Math.min(1, v / 30);
    let be = !0;
    for (let U = 0; U < L; U++) {
      if (!P[U]) {
        const Fa = qa();
        P[U] = { x: Fa.x, y: Fa.y };
      }
      const ve = U === 0 ? g : P[U - 1], Ae = g.x + 46 + U * 18, he = g.y + 21, ia = U === 0 ? g.x - T * 34 : ve.x - T * 19, ce = U === 0 ? g.y - O * 34 + 21 : ve.y - O * 19, ha = Ae + (ia - Ae) * pe, Ca = he + (ce - he) * pe, We = 1 - Math.exp(-t * (4.6 - U * 0.3));
      P[U].x += (ha - P[U].x) * We, P[U].y += (Ca - P[U].y) * We, (Math.abs(ha - P[U].x) > 0.4 || Math.abs(Ca - P[U].y) > 0.4) && (be = !1);
      const Sa = He.current[U];
      Sa && (Sa.style.translate = `${(P[U].x - 8).toFixed(2)}px ${(P[U].y - 8).toFixed(2)}px`), Sa && (Sa.style.scale = (v > 8 ? T : ye.current) < 0 ? "-1 1" : "1 1");
    }
    Ya.current && we();
    let ne = !1;
    const te = Xe.current;
    if (te) {
      const U = ht(te);
      if (te.carry) {
        const Ae = 1 - (1 - Math.min(1, (performance.now() - te.carry) / 380)) ** 3, he = g.x + ye.current * 22, ia = g.y - 6, ce = te.x + (he - te.x) * Ae, ha = (te.cy0 ?? U - 37) + (ia - 4 - (te.cy0 ?? U - 32)) * Ae;
        Ee.current && (Ee.current.style.translate = `${(ce - 20).toFixed(2)}px ${ha.toFixed(2)}px`);
      } else {
        const ve = `${(te.x - 20).toFixed(2)}px ${(U - 50).toFixed(2)}px`;
        Ee.current && (Ee.current.style.translate = ve), ft.current && (ft.current.style.translate = ve);
      }
      ne = !0;
    }
    ka.current && (ka.current.style.translate = `${(g.x - 20 + ye.current * 10).toFixed(2)}px ${(g.y - 56).toFixed(2)}px`);
    const ma = !Ze.current && !Te.current && !W.current ? Math.hypot(s.x - g.x, s.y - g.y) : 0;
    W.current || v > 0.6 || !be || ne || ma > 0.3 || (Ma = Re.current) != null && Ma.moved ? De.current = requestAnimationFrame(m) : De.current = 0;
  }, w = I(!1), X = I(!1), q = () => {
    De.current || (i.current = performance.now(), De.current = requestAnimationFrame(m));
  }, Z = I(0);
  Z.current = ya, ae(() => {
    q();
  }, [ya]), ae(() => () => {
    De.current && cancelAnimationFrame(De.current), De.current = 0;
  }, []), ae(() => () => {
    M.current && cancelAnimationFrame(M.current), M.current = 0, ra.current && cancelAnimationFrame(ra.current), ra.current = 0;
  }, []), Gt(() => {
    $ && (we(), q());
  }, [$]), Gt(() => {
    k && Le();
  }, [k]), ae(() => {
    const n = Be();
    if (!n) return;
    const t = () => {
      _a.current && (_a.current.style.translate = `0 ${(-n.scrollTop).toFixed(1)}px`);
    };
    return n.addEventListener("scroll", t, { passive: !0 }), () => n.removeEventListener("scroll", t);
  }, [e, p]), ae(() => {
    if (!e && !p) {
      Me.current = null, l(!1);
      return;
    }
    let n;
    const t = () => {
      n = setTimeout(() => {
        if (!me.current || !me.current.isConnected) return;
        const s = document.activeElement;
        !(ge.current || Ne.current.open || s && (/INPUT|TEXTAREA|SELECT/.test(s.tagName) || s.isContentEditable) || !!document.querySelector(".ppop, .dockpop")) && !Me.current && xo(), t();
      }, window.__albaScene === "snail" ? 1200 : 45e3 + Math.random() * 6e4);
    };
    return t(), () => clearTimeout(n);
  }, [e, p]), Gt(() => {
    if (!J) return;
    Oa();
    const n = Ba.current;
    if (!n || typeof ResizeObserver > "u") return;
    const t = new ResizeObserver(() => Oa());
    return t.observe(n), () => t.disconnect();
  }, [J, qe, Ce]);
  const le = () => {
    const n = Q();
    if (!n) return null;
    const t = n.clientWidth, s = n.clientHeight, g = n.getBoundingClientRect(), f = (T) => {
      const O = T.getBoundingClientRect();
      return { l: O.left - g.left, t: O.top - g.top, r: O.right - g.left, b: O.bottom - g.top };
    }, b = (T) => T.r > 0 && T.b > 0 && T.l < t && T.t < s, v = ".topbar, .dock, .foot, .bubble, .teaser, .egg, .hatch";
    let N, E = [];
    if (Va.current) {
      N = Array.from(n.querySelectorAll(".scroll .paper .stage, .scroll .paper .cap, .scroll .paper .lead, .scroll .paper .cols, .scroll .vside, " + v)).map(f).filter(b);
      const T = Array.from(n.querySelectorAll(".scroll .paper .stage, .scroll .paper .lead, .scroll .paper .cols")).map(f).filter(b), O = T.length ? Math.min(...T.map((pe) => pe.l)) - 10 : 0;
      if (O < 74) return null;
      N.push({ l: O, t: -10, r: t + 10, b: s + 10 });
    } else
      N = Array.from(n.querySelectorAll(".scroll .card, .scroll .pcard, .scroll h1, .scroll .sub, .scroll .phint, .scroll .ppop, " + v)).map(f).filter(b), E = Array.from(n.querySelectorAll(".scroll .card, .scroll .pcard, .dock")).map(f).filter((T) => b(T) && T.r - T.l > 90);
    const P = 190;
    return N.push({ l: -20, t: -20, r: t + 20, b: P }, { l: -20, t: -20, r: P, b: s + 20 }), { g: li(t, s, N, 12, 46, 12), hiding: E, W: t, H: s };
  }, Fe = () => {
    const n = le();
    if (!n || !R.current) return;
    const { g: t } = n, s = st(t, sa(t, R.current.x, R.current.y));
    if (!s) return;
    const { dist: g, prev: f } = Xa(t, s), b = dt(t, g, Math.random, 10);
    if (!b) return;
    const v = ct(t, lt(t, f, b)).map((N) => ga(t, N));
    Je.current = { moving: !0, until: performance.now() + 900 }, W.current = { path: v, i: 0, speed: Math.random() < 0.3 ? 128 : 50 }, Y("walk"), q();
  }, $e = 15, Za = (n, t) => {
    var b, v;
    const s = _a.current;
    if (!s) return;
    const g = document.createElement("i");
    g.className = "slime";
    const f = ((b = Be()) == null ? void 0 : b.scrollTop) ?? 0;
    g.style.translate = `${n.toFixed(1)}px ${(t + f).toFixed(1)}px`, s.style.translate = `0 ${(-f).toFixed(1)}px`, g.addEventListener("animationend", () => g.remove()), s.appendChild(g), s.childElementCount > 70 && ((v = s.firstElementChild) == null || v.remove());
  }, wt = () => {
    Me.current = null, h(null), l(!1);
  }, on = (n) => {
    var b;
    if (!me.current || !me.current.isConnected) {
      M.current = 0;
      return;
    }
    const t = Me.current;
    if (!t) {
      M.current = 0;
      return;
    }
    const s = Math.min(0.05, (n - z.current) / 1e3 || 0.016);
    z.current = n;
    const g = ((b = Be()) == null ? void 0 : b.scrollTop) ?? 0;
    if (g !== t.sc) {
      const v = g - t.sc;
      t.sc = g, t.y -= v;
      for (const N of t.path) N[1] -= v;
      _a.current && (_a.current.style.translate = `0 ${(-g).toFixed(1)}px`), Na.current && Le();
    }
    let f = 0;
    if (t.phase === "crawl" || t.phase === "leave")
      if (t.i >= t.path.length)
        if (t.phase === "crawl") fo();
        else {
          wt(), M.current = 0;
          return;
        }
      else {
        t.wave += s * (Math.PI * 2 / 1.45), f = Math.max(0, Math.sin(t.wave));
        const v = t.path[t.i], N = v[0] - t.x, E = v[1] - t.y, P = Math.hypot(N, E);
        if (P < 2) t.i += 1;
        else {
          Math.abs(N) > 1 && (wa.current = N >= 0 ? 1 : -1);
          const L = Math.max(-28, Math.min(28, Math.atan2(E, Math.abs(N) + 1e-3) * 180 / Math.PI));
          ja.current += (L - ja.current) * Math.min(1, s * 2);
          const T = $e * (0.1 + 0.9 * f);
          t.x += N / P * T * s, t.y += E / P * T * s, t.trail += T * s, t.trail >= 8 && (t.trail = 0, Za(t.x - wa.current * 12 - 4, t.y + 8));
        }
        if (t.phase === "leave" && ke.current) {
          const L = t.path[t.path.length - 1];
          Math.hypot(L[0] - t.x, L[1] - t.y) < 22 && (ke.current.dataset.state = "bye");
        }
      }
    t.phase !== "crawl" && t.phase !== "leave" && (ja.current += (0 - ja.current) * Math.min(1, s * 3)), ke.current && (ke.current.style.translate = `${(t.x - 17).toFixed(2)}px ${(t.y - 11).toFixed(2)}px`, ke.current.style.scale = wa.current < 0 ? "-1 1" : "1 1", ke.current.style.rotate = `${(ja.current * wa.current).toFixed(1)}deg`, ke.current.style.setProperty("--st", f.toFixed(3))), M.current = requestAnimationFrame(on);
  }, ho = () => {
    M.current || (z.current = performance.now(), M.current = requestAnimationFrame(on));
  }, rn = (n, t, s, g = () => !0) => {
    let f = -1, b = -1;
    for (let E = 0; E < n.free.length; E++) n.free[E] && g(E) && (f = Math.max(f, E % n.cols), b = Math.max(b, E / n.cols | 0));
    const v = [], N = (E) => {
      for (let P = 0; P < n.free.length; P++) {
        if (!n.free[P] || !g(P)) continue;
        const L = P % n.cols, T = P / n.cols | 0, O = L * n.cell + n.cell / 2, pe = T * n.cell + n.cell / 2;
        E === "r" && L >= f - 1 && t - O < 70 && v.push({ c: [L, T], out: [t + 26, pe] }), E === "b" && T >= b - 1 && s - pe < 70 && v.push({ c: [L, T], out: [O, s + 26] });
      }
    };
    return N("r"), v.length || N("b"), v;
  }, go = () => {
    const n = le(), t = Me.current;
    if (!n || !t) return null;
    const { g: s, W: g, H: f } = n, b = st(s, sa(s, t.x, t.y));
    if (!b) return null;
    const { dist: v, prev: N } = Xa(s, b), E = rn(s, g, f, (T) => v[T] >= 0);
    if (!E.length) return null;
    const P = E.reduce((T, O) => v[O.c[1] * s.cols + O.c[0]] < v[T.c[1] * s.cols + T.c[0]] ? O : T), L = ct(s, lt(s, N, P.c)).map((T) => ga(s, T));
    return L.push(P.out), L;
  }, bo = () => {
    const n = Me.current;
    if (!n) return;
    ke.current && (ke.current.dataset.state = "crawl");
    const t = go();
    if (!t) {
      ke.current && (ke.current.dataset.state = "bye"), setTimeout(wt, 700);
      return;
    }
    n.path = t, n.i = 0, n.phase = "leave";
  }, Lt = (n, t) => {
    const s = Me.current;
    if (!s || c.current !== n) return;
    s.phase = "talk", ke.current && (ke.current.dataset.state = "talk");
    const g = Ne.current.t.snailLines, f = Math.floor(Math.random() * g.length);
    h(g[f] ?? null), setTimeout(() => {
      if (c.current === n) {
        if (h(null), !Ne.current.open) {
          const b = Ne.current.t.snailReplies;
          D(b[f] ?? b[0] ?? null), setTimeout(() => {
            c.current === n && D(null);
          }, 2700);
        }
        setTimeout(() => {
          var b;
          t !== null && ((b = F.current) == null ? void 0 : b.token) === t && (F.current = null, Y(null)), c.current === n && bo();
        }, 3e3);
      }
    }, 2700);
  }, sn = () => {
    const n = Me.current;
    if (!n || !R.current || F.current || Ne.current.open || Re.current || Te.current || qt.current || !Ze.current) return null;
    const t = le();
    if (!t) return null;
    const { g: s } = t, g = st(s, sa(s, R.current.x, R.current.y));
    if (!g) return null;
    const { dist: f, prev: b } = Xa(s, g), v = [];
    for (const [N, E] of [[40, -13], [52, -13], [40, -26], [58, -30], [44, 4]]) for (const P of [wa.current, -wa.current]) v.push([P, N, E]);
    for (const [N, E, P] of v) {
      const L = n.x + N * E, T = n.y + P, O = sa(s, L, T);
      if (!s.free[O[1] * s.cols + O[0]] || f[O[1] * s.cols + O[0]] < 0) continue;
      const pe = ct(s, lt(s, b, O)).map((ne) => ga(s, ne));
      pe[Math.max(0, pe.length - 1)] = [L, T];
      const be = ++se.current;
      return F.current = { token: be }, Je.current = { moving: !0, until: performance.now() + 1500 }, W.current = { path: pe, i: 0, speed: 62 }, Y("walk"), q(), { ox: N * E, oy: P, side: N, token: be };
    }
    return null;
  }, fo = () => {
    const n = Me.current;
    if (!n) return;
    n.phase = "meet", ke.current && (ke.current.dataset.state = "look");
    const t = ++c.current;
    let s = sn();
    const g = performance.now(), f = setInterval(() => {
      var O;
      if (c.current !== t || !Me.current) {
        clearInterval(f);
        return;
      }
      if (!s && (s = sn(), !s)) {
        performance.now() - g > 2e4 && (clearInterval(f), Lt(t, null));
        return;
      }
      const b = ((O = F.current) == null ? void 0 : O.token) === s.token, v = R.current, N = Me.current, E = N.x + s.ox, P = N.y + s.oy, L = !!v && !W.current && Math.hypot(v.x - E, v.y - P) < 9;
      if (b && v && !W.current && !L && (W.current = { path: [[E, P]], i: 0, speed: 70 }, Y("walk"), q()), b && !L && performance.now() - g < 34e3) return;
      if (clearInterval(f), !b) {
        Lt(t, null);
        return;
      }
      Y(null), xe(-s.side), wa.current = s.side, ke.current && (ke.current.dataset.state = "shy");
      const T = s;
      setTimeout(() => Lt(t, T.token), 850);
    }, 150);
  }, xo = () => {
    var be;
    const n = le();
    if (!n) return !1;
    const { g: t, W: s, H: g } = n, f = rn(t, s, g), b = f.length ? f[Math.floor(Math.random() * f.length)] : null;
    let v = b ? b.c : null;
    for (let ne = 0; ne < 20 && !v; ne++) {
      const te = [Math.floor(Math.random() * t.cols), Math.floor(Math.random() * t.rows)];
      t.free[te[1] * t.cols + te[0]] && (v = te);
    }
    if (!v) return !1;
    const { dist: N, prev: E } = Xa(t, v);
    let P = null, L = 1 / 0;
    for (let ne = 0; ne < 10; ne++) {
      const te = dt(t, N, Math.random, 7, 20) ?? dt(t, N, Math.random, 3, 40);
      if (!te) continue;
      const [ma, Ma] = ga(t, te), U = [-1, 1].some((Ae) => {
        const he = sa(t, ma + Ae * 40, Ma - 13);
        return t.free[he[1] * t.cols + he[0]] === 1;
      }), ve = Math.abs(te[1] - v[1]) + (U ? 0 : 100);
      (!P || ve < L) && (P = te, L = ve);
    }
    const T = ga(t, v), O = b ? b.out : T, pe = [T, ...P ? ct(t, lt(t, E, P)).map((ne) => ga(t, ne)) : []];
    return c.current += 1, Me.current = { x: O[0], y: O[1], path: pe, i: 0, phase: "crawl", wave: 0, trail: 0, sc: ((be = Be()) == null ? void 0 : be.scrollTop) ?? 0 }, wa.current = pe[0][0] >= O[0] ? 1 : -1, h(null), l(!0), ke.current && (ke.current.dataset.state = "crawl"), ho(), !0;
  }, Pt = () => {
    var f;
    const n = Ge.current, t = Q();
    if (!n || n.phase === "out") return;
    n.phase = "out", n.landed = !1, Ta.current && (Ta.current.dataset.state = "fly");
    const s = (t == null ? void 0 : t.clientWidth) ?? 800;
    n.tx = n.x < s / 2 ? -60 : s + 60, n.ty = Math.max(30, n.y - 90);
    const g = n.token;
    ((f = F.current) == null ? void 0 : f.token) === g && (Y("look"), setTimeout(() => {
      var b;
      ((b = F.current) == null ? void 0 : b.token) === g && (Y(null), F.current = null);
    }, 1500));
  }, vo = () => {
    const n = Ge.current, t = le();
    if (!n || !t || !R.current) return !1;
    const { g: s } = t, g = st(s, sa(s, R.current.x, R.current.y));
    if (!g) return !1;
    const { dist: f, prev: b } = Xa(s, g), v = dt(s, f, Math.random, 6, 13) ?? dt(s, f, Math.random, 2, 18);
    if (!v) return !1;
    const [N, E] = ga(s, v);
    n.tx = N, n.ty = E - 48;
    const P = ct(s, lt(s, b, v)).map((T) => ga(s, T)), L = n.token;
    return setTimeout(() => {
      var T, O;
      ((T = Ge.current) == null ? void 0 : T.token) !== L || Ge.current.phase !== "tease" || ((O = F.current) == null ? void 0 : O.token) !== L || !P.length || (W.current = { path: P, i: 0, speed: 112 }, Y("walk"), q());
    }, 380), !0;
  }, ln = (n) => {
    var L, T;
    if (!me.current || !me.current.isConnected) {
      ra.current = 0;
      return;
    }
    const t = Ge.current, s = Q();
    if (!t || !s || !R.current) {
      ra.current = 0, Ge.current = null, nt(null);
      return;
    }
    const g = Math.min(0.05, (n - bt.current) / 1e3 || 0.016);
    bt.current = n, t.t += g;
    const f = ((L = Be()) == null ? void 0 : L.scrollTop) ?? 0;
    if (f !== t.sc) {
      const O = f - t.sc;
      t.sc = f, t.y -= O, t.ty -= O;
    }
    const b = R.current, v = s.clientWidth;
    if (t.phase !== "out" && ((T = F.current) == null ? void 0 : T.token) !== t.token && Pt(), t.phase === "in")
      t.tx = b.x + ye.current * 30, t.ty = b.y - 50, Math.hypot(t.tx - t.x, t.ty - t.y) < 24 && (t.phase = "tease", t.t0 = t.t, t.next = t.t + 1.1, Y("look"));
    else if (t.phase === "tease") {
      const pe = Math.hypot(b.x - t.tx, b.y - (t.ty + 48)) < 26;
      (pe || t.t >= t.next) && (pe && (t.dodges += 1), t.dodges >= 3 || t.t - t.t0 > 15 ? (t.phase = "perch", t.next = t.t + 4.2, W.current = null, Y(null)) : vo() ? t.next = t.t + 3.4 : Pt());
    } else if (t.phase === "perch")
      t.tx = b.x - ye.current * 9, t.ty = b.y - 15, !t.landed && Math.hypot(t.tx - t.x, t.ty - t.y) < 4 && (t.landed = !0, Ta.current && (Ta.current.dataset.state = "perch"), Ga.current && (Ga.current.style.translate = `${(b.x - 20).toFixed(1)}px ${(b.y - 62).toFixed(1)}px`, Ga.current.dataset.state = "on")), t.t >= t.next && Pt();
    else if (t.x < -40 || t.x > v + 40) {
      Ge.current = null, ra.current = 0, nt(null);
      return;
    }
    if (t.landed)
      t.x = t.tx, t.y = t.ty, t.vx = 0, t.vy = 0;
    else {
      const O = t.tx - t.x, pe = t.ty - t.y, be = Math.hypot(O, pe), ne = t.phase === "out" ? 130 : t.phase === "perch" ? 60 : 100, te = Math.min(ne, be * 3), ma = 1 - Math.exp(-g * 3.6);
      t.vx += ((be > 0.5 ? O / be * te : 0) - t.vx) * ma, t.vy += ((be > 0.5 ? pe / be * te : 0) - t.vy) * ma, t.x += t.vx * g, t.y += t.vy * g;
    }
    const N = t.landed ? 0 : 1, E = Math.sin(t.t * 4.7) * 5 * N, P = (Math.sin(t.t * 9.3) * 4 + Math.sin(t.t * 2.3) * 5) * N;
    Ta.current && (Ta.current.style.translate = `${(t.x + E - 12).toFixed(2)}px ${(t.y + P - 12).toFixed(2)}px`, Ta.current.style.rotate = `${Math.max(-20, Math.min(20, t.vx * 0.14)).toFixed(1)}deg`), ra.current = requestAnimationFrame(ln);
  }, yo = () => {
    var v;
    const n = Q();
    if (!n || !R.current || F.current || Ge.current) return !1;
    const t = n.clientWidth, s = n.clientHeight, g = ++se.current;
    F.current = { token: g };
    const f = R.current, b = f.x < t - 260;
    return Ge.current = { x: b ? Math.min(t + 30, f.x + 420 + Math.random() * 160) : f.x - 380, y: Math.max(40, Math.min(s - 80, f.y - 150 - Math.random() * 130)), vx: b ? -70 : 70, vy: 20, tx: f.x, ty: f.y - 50, phase: "in", t: 0, t0: 0, next: 0, dodges: 0, landed: !1, token: g, sc: ((v = Be()) == null ? void 0 : v.scrollTop) ?? 0 }, nt(Math.random() < 0.7 ? "butterfly" : "bee"), ra.current || (bt.current = performance.now(), ra.current = requestAnimationFrame(ln)), !0;
  }, ot = () => {
    F.current = null, Xe.current = null, Qa(!1);
  }, ft = I(null), cn = () => {
    Ee.current && (Ee.current.dataset.state = "down"), setTimeout(() => {
      Xe.current = null, Qa(!1);
    }, 480);
  }, ko = (n) => {
    const t = () => {
      var f;
      return ((f = F.current) == null ? void 0 : f.token) === n;
    }, s = (f) => setTimeout(() => {
      t() && (Y(null), F.current = null);
    }, f), g = ["dance", "flap", "nap", "zoom", "cluck", "scratch", "dance", "zoom"][Math.floor(Math.random() * 8)];
    if (g === "zoom") {
      F.current = null;
      const f = (b) => {
        if (b === 0) {
          Y(null);
          return;
        }
        Fe(), W.current && (W.current.speed = 135);
        const v = setInterval(() => {
          W.current || (clearInterval(v), f(b - 1));
        }, 200);
      };
      f(2);
      return;
    }
    if (g === "cluck") {
      Y("flap"), D(Ne.current.t.cluck), setTimeout(() => D(null), 2600), s(2400);
      return;
    }
    Y(g), s(g === "nap" ? 4600 : g === "dance" ? 2300 : g === "flap" ? 1700 : 1500);
  }, dn = 25, wo = (n, t, s) => {
    for (const g of [1, -1]) {
      const f = n - g * dn, b = t - 20;
      if (s(f, b)) return { sx: f, sy: b, face: g };
    }
    return null;
  }, Co = () => {
    var P;
    const n = le();
    if (!n || !R.current) return !1;
    const { g: t } = n, s = st(t, sa(t, R.current.x, R.current.y));
    if (!s) return !1;
    const { dist: g } = Xa(t, s), f = (L, T) => {
      const O = sa(t, L, T);
      return t.free[O[1] * t.cols + O[0]] === 1 && g[O[1] * t.cols + O[0]] >= 0;
    };
    let b = null;
    for (let L = 0; L < 14 && !b; L++) {
      const T = dt(t, g, Math.random, 9);
      if (!T) return !1;
      const [O, pe] = ga(t, T), be = O, ne = pe + 18, te = wo(be, ne, f);
      te && (b = { px: be, py: ne, ...te });
    }
    if (!b) return !1;
    const v = b;
    Xe.current = { x: v.px, y: v.py, sc0: ((P = Be()) == null ? void 0 : P.scrollTop) ?? 0 }, Qa(!0);
    const N = ++se.current;
    F.current = { token: N }, q();
    const E = () => {
      var L;
      return ((L = F.current) == null ? void 0 : L.token) === N;
    };
    return setTimeout(() => {
      var ia;
      if (!E()) return;
      const L = le();
      if (!L || !R.current) return ot();
      const T = st(L.g, sa(L.g, R.current.x, R.current.y)), O = sa(L.g, v.sx, v.sy);
      if (!T) return ot();
      const pe = Xa(L.g, T);
      if (pe.dist[O[1] * L.g.cols + O[0]] < 0) return ot();
      const be = ct(L.g, lt(L.g, pe.prev, O)).map((ce) => ga(L.g, ce));
      be[be.length - 1] = [v.sx, v.sy], Je.current = { moving: !0, until: performance.now() + 1200 }, W.current = { path: be, i: 0, speed: Math.random() < 0.5 ? 125 : 52 }, Y("walk"), q();
      let ne = "walk", te = 0, ma = ((ia = Be()) == null ? void 0 : ia.scrollTop) ?? 0, Ma = 0, U = 0;
      const ve = performance.now(), Ae = () => {
        var ce;
        return ((ce = document.querySelector(".mb")) == null ? void 0 : ce.clientHeight) ?? 600;
      }, he = setInterval(() => {
        var Sa;
        const ce = Xe.current;
        if (!E() || !ce || !R.current) {
          clearInterval(he);
          return;
        }
        const ha = R.current, Ca = ht(ce), We = ((Sa = Be()) == null ? void 0 : Sa.scrollTop) ?? 0;
        if (We !== ma && (ma = We, Ma = performance.now() + 2500), ne === "walk" || ne === "peck") {
          if (performance.now() - ve > 45e3) {
            clearInterval(he), cn(), Y(null), F.current = null;
            return;
          }
          const Fa = ce.x - v.face * dn, Wa = Math.max(46, Math.min(Ae() - 74, Ca - 20)), rt = Math.hypot(Fa - ha.x, Wa - ha.y);
          if (Math.abs(Wa - (Ca - 20)) > 10) {
            if (U += 100, ne === "peck" && (ne = "walk", Y(null)), U > 6e3) {
              clearInterval(he), cn(), Y(null), F.current = null;
              return;
            }
            rt > 6 && (W.current ? W.current.path[W.current.path.length - 1] = [Fa, Wa] : (Je.current = { moving: !0, until: performance.now() + 700 }, W.current = { path: [[Fa, Wa]], i: 0, speed: 90 }, q()));
            return;
          }
          U = 0, rt > (ne === "peck" ? 7 : 4) ? (ne === "peck" && Y(rt > 70 ? "run" : "walk"), ne === "peck" || performance.now() < Ma ? (Je.current = { moving: !0, until: performance.now() + 700 }, W.current ? (W.current.path = [[Fa, Wa]], W.current.i = 0, W.current.speed = rt > 26 ? 150 : 70) : (W.current = { path: [[Fa, Wa]], i: 0, speed: rt > 26 ? 150 : 70 }, q())) : W.current ? W.current.path[W.current.path.length - 1] = [Fa, Wa] : (Je.current = { moving: !0, until: performance.now() + 900 }, W.current = { path: [[Fa, Wa]], i: 0, speed: rt > 70 ? 150 : 75 }, q())) : W.current || (xe(v.face), ne === "walk" ? (ne = "peck", Y("peck")) : (Y((zn) => zn === "peck" ? zn : "peck"), te += 100)), ne === "peck" && te >= 1500 && (ne = "pull", Y("pull"), Ee.current && (Ee.current.dataset.state = "pull"));
          return;
        }
        te += 100, ne === "pull" && te >= 2150 ? (ne = "carry", ce.cy0 = Ca - 37, ce.carry = performance.now(), Y(null), Ee.current && (Ee.current.dataset.state = "carry", Ee.current.dataset.face = String(ye.current)), ft.current && (ft.current.dataset.state = "out"), q()) : ne === "carry" && te >= 2650 ? (ne = "swallow", Y("gulp"), Ee.current && (Ee.current.dataset.state = "swallow", Ee.current.dataset.face = String(ye.current)), ka.current && (ka.current.dataset.state = "on")) : ne === "swallow" && te >= 3900 && (clearInterval(he), Xe.current = null, Qa(!1), ko(N));
      }, 100);
    }, 2100), !0;
  }, So = (n) => {
    var g;
    if (n.button !== 0 || J || !Q()) return;
    const t = /(-?[\d.]+)px\s+(-?[\d.]+)px/.exec(String(((g = fe.current) == null ? void 0 : g.style.translate) ?? "")), s = ze();
    R.current = { x: s.x + (t ? parseFloat(t[1]) : 0), y: s.y + (t ? parseFloat(t[2]) : 0) }, Re.current = { id: n.pointerId, sx: n.clientX, sy: n.clientY, lx: n.clientX, ly: n.clientY, moved: !1 };
    try {
      n.currentTarget.setPointerCapture(n.pointerId);
    } catch {
    }
  }, zo = (n) => {
    const t = Re.current;
    if (!t || t.id !== n.pointerId) return;
    if (!t.moved) {
      if (Math.hypot(n.clientX - t.sx, n.clientY - t.sy) < 6) return;
      t.moved = !0, t.lx = t.sx, t.ly = t.sy, W.current = null, Te.current = !1, Ye.current.x = 0, Ye.current.y = 0, ot(), at(!0), Y("struggle"), D(Ne.current.t.cluck);
    }
    const s = Q();
    !s || !R.current || (R.current.x = Math.max(0, Math.min(s.clientWidth, R.current.x + (n.clientX - t.lx))), R.current.y = Math.max(0, Math.min(s.clientHeight, R.current.y + (n.clientY - t.ly))), t.lx = n.clientX, t.ly = n.clientY, q());
  }, pn = (n) => {
    const t = Re.current;
    if (!(!t || t.id !== n.pointerId)) {
      Re.current = null;
      try {
        n.currentTarget.releasePointerCapture(n.pointerId);
      } catch {
      }
      t.moved && (pa.current = !0, at(!1), D(null), Y("land"), setTimeout(() => Y((s) => s === "land" ? null : s), 520), setTimeout(() => {
        if (!Ze.current) {
          un();
          return;
        }
        const s = le();
        if (!s || !R.current) return;
        const g = sa(s.g, R.current.x, R.current.y);
        s.g.free[g[1] * s.g.cols + g[0]] || Fe();
      }, 700));
    }
  };
  ae(() => {
    if (!Qe) return;
    const n = setInterval(() => Y("struggle"), 120);
    return () => clearInterval(n);
  }, [Qe]);
  const un = () => {
    ot();
    const n = ze(), t = R.current ?? n, s = Math.hypot(n.x - t.x, n.y - t.y);
    if (s < 30) {
      W.current = { path: [[n.x, n.y]], i: 0, speed: 60 }, Y("walk"), q();
      return;
    }
    const g = Math.min(150, s * 0.45), f = (t.x + n.x) / 2;
    let b = Math.min(t.y, n.y) - g;
    const v = Q(), N = v == null ? void 0 : v.querySelector(".dock");
    if (v && N) {
      const L = v.getBoundingClientRect(), T = N.getBoundingClientRect(), O = { l: T.left - L.left, r: T.right - L.left, t: T.top - L.top }, pe = Math.min(t.x, n.x);
      Math.max(t.x, n.x) > O.l - 20 && pe < O.r + 20 && (b = Math.min(b, O.t - 50));
    }
    const E = [];
    for (let L = 1; L <= 10; L++) {
      const T = L / 10;
      E.push([(1 - T) ** 2 * t.x + 2 * (1 - T) * T * f + T ** 2 * n.x, (1 - T) ** 2 * t.y + 2 * (1 - T) * T * b + T ** 2 * n.y]);
    }
    Te.current = !0, W.current = { path: E, i: 0, speed: 175 }, Y("fly"), q();
    const P = ++oe.current;
    setTimeout(() => {
      oe.current !== P || !Te.current || (Te.current = !1, W.current = null, R.current = ze(), Y(null));
    }, 2600);
  }, mn = I(!1);
  ae(() => {
    if (mn.current && !e && un(), mn.current = e, !e && !p) return;
    const n = window.__albaRoamMs ?? 0;
    let t, s = !0;
    const g = () => {
      t = setTimeout(() => {
        if (!fe.current || !fe.current.isConnected) return;
        const N = document.activeElement;
        if (!(ge.current || Ne.current.open || N && (/INPUT|TEXTAREA|SELECT/.test(N.tagName) || N.isContentEditable) || !!document.querySelector(".ppop, .dockpop")) && !W.current && !F.current && !qt.current) {
          const P = window.__albaHunt, L = window.__albaScene;
          !(e && (L === "butterfly" || !s && !L && Math.random() < 0.12) && yo()) && !(e && L !== "butterfly" && L !== "snail" && (s || Math.random() < (P ?? 0.4)) && Co()) && Fe(), s = !1;
        }
        g();
      }, n || (s ? 4500 : 3500 + Math.random() * 5e3));
    };
    g();
    const f = document.querySelector(".mb .scroll");
    let b;
    const v = () => {
      F.current || (W.current = null, clearTimeout(b), b = setTimeout(() => {
        if (Ne.current.open || !R.current || F.current) return;
        const N = le();
        if (!N) return;
        const E = sa(N.g, R.current.x, R.current.y);
        N.g.free[E[1] * N.g.cols + E[0]] || Fe();
      }, 450));
    };
    return f == null || f.addEventListener("scroll", v, { passive: !0 }), () => {
      clearTimeout(t), clearTimeout(b), f == null || f.removeEventListener("scroll", v);
    };
  }, [e, p]), ae(() => {
    J && (W.current = null, ot());
  }, [J]);
  const qt = I(!1);
  qt.current = La, ae(() => {
    if (typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const n = window.__albaHenMs ?? 0, t = window.__albaAct;
    let s, g;
    const f = { peck: 1800, look: 2300, flap: 1600, scratch: 1400, nap: 4800, walk: 1500, dizzy: 1800 }, b = () => {
      s = setTimeout(() => {
        const v = document.activeElement;
        if (!(ge.current || Ne.current.open || W.current || F.current || v && (/INPUT|TEXTAREA|SELECT/.test(v.tagName) || v.isContentEditable) || !!document.querySelector(".ppop, .dockpop"))) {
          const E = ["peck", "peck", "peck", "look", "look", "flap", "scratch", "nap", "dizzy", ...Ze.current ? [] : ["walk", "walk", "walk"]], P = t ?? E[Math.floor(Math.random() * E.length)];
          if (P === "walk") {
            const L = ze(), T = L.x + Math.round(-4 + Math.random() * 44);
            W.current = { path: [[T, L.y]], i: 0, speed: 38 }, q();
          }
          Y(P), !window.__albaHold && P !== "walk" && (g = setTimeout(() => Y(null), n ? f[P] / 2 : f[P]));
        }
        b();
      }, n || 3500 + Math.random() * 4500);
    };
    return b(), () => {
      clearTimeout(s), clearTimeout(g);
    };
  }, []);
  const hn = /^alba(-[a-z0-9]{1,20})?$/, gn = () => "alba-" + Date.now().toString(36), Ao = async () => {
    try {
      const n = await j.get("/apps/alba/api/chat-slot");
      if (n && typeof n.name == "string" && hn.test(n.name)) return n.name;
    } catch {
    }
    try {
      const n = localStorage.getItem("alba.chatname") || localStorage.getItem("alba.chatslot");
      if (n && hn.test(n)) return n;
    } catch {
    }
    return null;
  }, bn = async (n) => {
    try {
      localStorage.setItem("alba.chatname", n), localStorage.removeItem("alba.chatslot");
    } catch {
    }
    try {
      await j.post("/apps/alba/api/chat-slot", { name: n });
    } catch {
    }
  }, fn = async (n) => {
    const t = await j.post("/api/chat/slots", { name: n, agent: "alba-bot" });
    return (t == null ? void 0 : t.key) ?? null;
  }, Dt = async () => {
    if (ta(!1), Ce) return Ce;
    try {
      const n = await Ao(), t = n ?? gn(), s = await fn(t);
      if (!s) throw new Error("no slot");
      return n !== t && await bn(t), za(s), s;
    } catch {
      return ta(!0), null;
    }
  }, [No, To] = B(0), Mo = async () => {
    re([{ from: "al", text: Ne.current.t.remHello }]), fa(!1);
    const n = Ce, t = gn();
    try {
      const s = await fn(t);
      if (!s) throw new Error("no slot");
      await bn(t), za(s);
    } catch {
      ta(!0);
      return;
    }
    if (n)
      try {
        await j.del(`/api/chat/slots/${encodeURIComponent(n)}`);
      } catch {
        re((s) => [...s, { from: "al", text: Ne.current.t.chatResetOld }]);
      }
    To((s) => s + 1);
  }, xn = (n, t) => re((s) => [...s, { from: t, text: n }]), Ct = (n) => setTimeout(() => xn(n, "al"), 120);
  ae(() => {
    J && !Ce && !de && (V(!0), Dt());
  }, [J]), ae(() => {
    J && ue.length === 0 && re([{ from: "al", text: y.remHello }]);
  }, [J]), ae(() => {
    const n = la.current;
    n && (n.scrollTop = n.scrollHeight);
  }, [ue, J, qe]);
  const Bt = (n, t) => {
    const s = { id: Math.random().toString(36).slice(2, 9), text: n, createdAt: (/* @__PURE__ */ new Date()).toISOString(), status: "pending", ...t ? { due: t } : {} };
    C(s), xa(null), Ct(y.remSaved(t && t > St() ? y.remOnDay(d(t)) : y.remNextLabel));
  }, Ot = !qe, Fo = /^\s*(?:cosa|che|come|quando|dove|perch[eé]|chi|quale|quali|quanto|what|how|when|where|why|who|which|qu[eé]|c[oó]mo|cu[aá]ndo|d[oó]nde|quoi|comment|pourquoi|o que|por que|was|wie|wann|wo|warum|wer)\b/i, vn = async (n) => {
    const t = await Dt();
    if (t && n)
      try {
        await j.post("/api/chat?ws=1", { message: n, slot: t, agent: "alba-bot", embed_app: "alba" });
      } catch {
      }
  }, yn = I(() => {
  });
  yn.current = (n) => {
    na(!0), V(!0), n.includes("[alba-login") && (fa(!0), setTimeout(() => fa(!1), 6e5)), vn(n);
  }, ae(() => {
    const n = (t) => {
      var g;
      const s = (g = t.detail) == null ? void 0 : g.message;
      typeof s == "string" && s && yn.current(s);
    };
    return window.addEventListener("alba:ask", n), () => window.removeEventListener("alba:ask", n);
  }, []);
  const kn = () => {
    const n = Se.trim();
    if (!n) return;
    if (Ve(""), xn(n, "me"), da) {
      const s = Wn(n, _);
      return s.due ? Bt(da, s.due) : mi.test(n) ? Bt(da) : Ct(`${y.remAsk} (${y.remAskPh})`);
    }
    if (/\?\s*$/.test(n) || Fo.test(n)) {
      Ct(y.remToChat), setTimeout(() => void vn(n), 650);
      return;
    }
    const t = Wn(n, _);
    t.due ? Bt(t.text, t.due) : (xa(t.text), Ct(y.remAsk));
  };
  return /* @__PURE__ */ r("div", { ref: me, children: [
    J ? /* @__PURE__ */ r("div", { ref: Ba, className: "bubble" + (Ot ? " chat" : ""), children: [
      /* @__PURE__ */ r("div", { className: "bhead", children: [
        /* @__PURE__ */ a("h4", { children: "Alba" }),
        /* @__PURE__ */ r("div", { style: { display: "flex", gap: 6, alignItems: "center" }, children: [
          /* @__PURE__ */ a("button", { className: "ib", title: y.chatReset, "aria-label": y.chatReset, onClick: () => void Mo(), children: /* @__PURE__ */ a(Yt, { size: 14 }) }),
          va.length ? /* @__PURE__ */ r("button", { className: "talk", title: y.remPending, onClick: () => ee((n) => !n), children: [
            /* @__PURE__ */ a(Nn, { size: 13 }),
            " ",
            va.length
          ] }) : null,
          Ot ? /* @__PURE__ */ a("button", { className: "ib", title: y.chatOpenCrew, "aria-label": y.chatOpenCrew, onClick: () => S({ ...Ce ? { slotKey: Ce } : { agent: "alba-bot" } }), children: /* @__PURE__ */ a(_t, { size: 15 }) }) : /* @__PURE__ */ a("button", { className: "ib", title: y.remTalk, "aria-label": y.remTalk, onClick: () => {
            V(!0), Dt();
          }, children: /* @__PURE__ */ a(ut, { size: 16 }) })
        ] })
      ] }),
      x && va.length ? /* @__PURE__ */ r("div", { className: "plist", style: { margin: "0 0 10px", paddingTop: 0, borderTop: 0 }, children: [
        /* @__PURE__ */ a("b", { children: y.remPending }),
        va.map((n) => /* @__PURE__ */ r("div", { className: "pitem", children: [
          /* @__PURE__ */ a(Nn, { size: 14, style: { marginTop: 3, color: "var(--accent)" } }),
          /* @__PURE__ */ r("span", { children: [
            n.text,
            /* @__PURE__ */ a("em", { children: n.due && n.due > St() ? y.remOnDay(d(n.due)) : y.remNextLabel })
          ] }),
          /* @__PURE__ */ a("button", { className: "ib", title: y.remDelete, "aria-label": y.remDelete, onClick: () => void o(n.id), children: /* @__PURE__ */ a(Zn, { size: 14 }) })
        ] }, n.id))
      ] }) : null,
      Ot ? qe ? /* @__PURE__ */ r("div", { children: [
        /* @__PURE__ */ a("p", { className: "ok", style: { color: "var(--muted)" }, children: y.chatUnavailable }),
        /* @__PURE__ */ r("button", { className: "talk", onClick: () => S({ agent: "alba-bot" }), children: [
          /* @__PURE__ */ a(_t, { size: 14 }),
          " ",
          y.chatOpenCrew
        ] })
      ] }) : Ce ? /* @__PURE__ */ r(ea, { children: [
        ca ? /* @__PURE__ */ r("div", { className: "loginhint", children: [
          /* @__PURE__ */ a("span", { children: y.loginHint }),
          /* @__PURE__ */ r("button", { className: "talk", onClick: () => S(Ce ? { slotKey: Ce } : { agent: "alba-bot" }), children: [
            /* @__PURE__ */ a(_t, { size: 13 }),
            " ",
            y.loginOpen
          ] })
        ] }) : null,
        /* @__PURE__ */ a("div", { className: "chatbox", children: /* @__PURE__ */ a(vr, { slotKey: Ce, agent: "alba-bot", placeholder: y.remPlaceholder, frameless: !0, startAtBottom: !0 }, Ce + ":" + No) })
      ] }) : /* @__PURE__ */ a("p", { className: "ok", style: { color: "var(--muted)" }, children: "…" }) : /* @__PURE__ */ r(ea, { children: [
        /* @__PURE__ */ a("div", { className: "msgs", ref: la, children: ue.map((n, t) => /* @__PURE__ */ a("div", { className: "msg " + n.from, children: n.text }, t)) }),
        /* @__PURE__ */ r("div", { className: "rin", children: [
          /* @__PURE__ */ a("input", { autoFocus: !0, value: Se, onChange: (n) => Ve(n.target.value), onKeyDown: (n) => n.key === "Enter" && kn(), placeholder: da ? y.remAskPh : y.remPlaceholder }),
          /* @__PURE__ */ a("button", { className: "ib", title: y.add, "aria-label": y.add, onClick: kn, children: /* @__PURE__ */ a(fr, { size: 16 }) })
        ] })
      ] })
    ] }) : null,
    $ && !J ? /* @__PURE__ */ a("div", { ref: Ya, className: "teaser", role: "status", children: $ }) : null,
    /* @__PURE__ */ a("button", { ref: fe, className: "mascot" + ($ && !J ? " hop" : "") + (Pa ? " act-" + Pa : "") + (e || p ? " roaming" : "") + (Qe ? " dragging" : ""), "aria-label": "Alba", title: "Alba", onPointerDown: So, onPointerMove: zo, onPointerUp: pn, onPointerCancel: pn, onClick: () => {
      if (pa.current) {
        pa.current = !1;
        return;
      }
      na((n) => !n);
    }, children: /* @__PURE__ */ a("svg", { ref: Ke, viewBox: "0 0 64 64", "aria-hidden": "true", children: /* @__PURE__ */ r("g", { className: "hen", children: [
      /* @__PURE__ */ r("g", { className: "hentail", children: [
        /* @__PURE__ */ a("ellipse", { cx: "14", cy: "34", rx: "5", ry: "10", transform: "rotate(-28 14 34)", fill: "#F4C27A" }),
        /* @__PURE__ */ a("ellipse", { cx: "17", cy: "30", rx: "4", ry: "9", transform: "rotate(-8 17 30)", fill: "#F8D79B" })
      ] }),
      /* @__PURE__ */ r("g", { stroke: "#F59E0B", strokeWidth: "2.4", strokeLinecap: "round", fill: "none", children: [
        /* @__PURE__ */ a("g", { className: "legback", children: /* @__PURE__ */ a("path", { d: "M27 51 V58 M24.5 58.5 H29.5" }) }),
        /* @__PURE__ */ a("g", { className: "legfront", children: /* @__PURE__ */ a("path", { d: "M36 51 V58 M33.5 58.5 H38.5" }) })
      ] }),
      /* @__PURE__ */ a("ellipse", { cx: "30", cy: "38", rx: "20", ry: "16", fill: "#FFF4DC" }),
      /* @__PURE__ */ a("g", { className: "henwing", children: /* @__PURE__ */ a("ellipse", { cx: "27", cy: "41", rx: "10", ry: "6.8", transform: "rotate(-14 27 41)", fill: "#F6D9A0" }) }),
      /* @__PURE__ */ r("g", { className: "henhead", children: [
        /* @__PURE__ */ a("circle", { cx: "42", cy: "22", r: "11", fill: "#FFF4DC" }),
        /* @__PURE__ */ r("g", { fill: "#EF4444", children: [
          /* @__PURE__ */ a("circle", { cx: "37", cy: "12.5", r: "3.4" }),
          /* @__PURE__ */ a("circle", { cx: "42.5", cy: "10.5", r: "3.8" }),
          /* @__PURE__ */ a("circle", { cx: "48", cy: "13", r: "3.2" })
        ] }),
        /* @__PURE__ */ a("path", { className: "beakU", d: "M52 21 L60 24 L52 24 Z", fill: "#F59E0B" }),
        /* @__PURE__ */ a("path", { className: "beakL", d: "M52 24 L60 24 L52 27 Z", fill: "#E88A0B" }),
        /* @__PURE__ */ a("ellipse", { cx: "50.5", cy: "30", rx: "2.2", ry: "3.2", fill: "#EF4444" }),
        /* @__PURE__ */ a("ellipse", { className: "eye", cx: "44.5", cy: "21", rx: "1.9", ry: "2.5", fill: "#3B1D06" }),
        /* @__PURE__ */ a("circle", { cx: "41", cy: "27", r: "2.6", fill: "#FB7185", opacity: ".5" })
      ] }),
      /* @__PURE__ */ a("circle", { className: "bulge", cx: "47", cy: "29", r: "2.6", fill: "#F9A8D4" }),
      /* @__PURE__ */ a("text", { className: "zz", x: "52", y: "10", fontSize: "11", fontWeight: "700", fill: "#93C5FD", children: "z" })
    ] }) }) }),
    va.length && !La ? /* @__PURE__ */ a("span", { className: "egg", title: y.remPending, children: /* @__PURE__ */ a("b", { children: va.length > 9 ? "9+" : va.length }) }) : null,
    La ? /* @__PURE__ */ r("svg", { className: "hatch", viewBox: "0 0 30 36", "aria-hidden": "true", children: [
      /* @__PURE__ */ r("g", { className: "hchick", children: [
        /* @__PURE__ */ a("circle", { cx: "15", cy: "17", r: "7.5", fill: "#FDE047" }),
        /* @__PURE__ */ a("path", { d: "M21.5 16 L26 17.4 L21.5 18.8 Z", fill: "#F59E0B" }),
        /* @__PURE__ */ a("circle", { cx: "17.6", cy: "15.2", r: "1.1", fill: "#3B1D06" })
      ] }),
      /* @__PURE__ */ a("path", { d: "M3 22 Q3 33 15 34 Q27 33 27 22 L22.5 19.5 L19 23 L15 19.5 L11 23 L7.5 19.5 Z", fill: "#FFF4DC", stroke: "#F4C27A", strokeWidth: "1.4" }),
      /* @__PURE__ */ a("g", { className: "htop", children: /* @__PURE__ */ a("path", { d: "M3 21.5 Q3 5 15 3 Q27 5 27 21.5 L22.5 19 L19 22.5 L15 19 L11 22.5 L7.5 19 Z", fill: "#FFF4DC", stroke: "#F4C27A", strokeWidth: "1.4" }) })
    ] }) : null,
    Array.from({ length: Math.min(ya, 6) }).map((n, t) => /* @__PURE__ */ a("div", { className: "chickwrap", ref: (s) => {
      He.current[t] = s;
    }, "aria-hidden": "true", children: /* @__PURE__ */ r("svg", { viewBox: "0 0 24 24", className: "chick", style: { animationDelay: t * 0.37 + "s" }, children: [
      /* @__PURE__ */ a("ellipse", { cx: "10.5", cy: "14.5", rx: "8", ry: "7", fill: "#FDE047" }),
      /* @__PURE__ */ a("circle", { cx: "14.5", cy: "8.5", r: "5", fill: "#FDE047" }),
      /* @__PURE__ */ a("path", { d: "M18.8 8 L22.8 9.2 L18.8 10.4 Z", fill: "#F59E0B" }),
      /* @__PURE__ */ a("circle", { cx: "15.7", cy: "7.6", r: "1", fill: "#3B1D06" }),
      /* @__PURE__ */ a("path", { d: "M9.5 21 V23.4 M12.5 21 V23.4", stroke: "#F59E0B", strokeWidth: "1.6", strokeLinecap: "round" })
    ] }) }, t)),
    It && Xe.current ? /* @__PURE__ */ r(ea, { children: [
      /* @__PURE__ */ r("div", { className: "wormspot", ref: ft, "data-state": "in", style: { translate: `${Xe.current.x - 20}px ${Xe.current.y - 50}px` }, "aria-hidden": "true", children: [
        /* @__PURE__ */ r("svg", { className: "mound", viewBox: "0 0 40 14", children: [
          /* @__PURE__ */ a("ellipse", { cx: "20", cy: "9", rx: "17", ry: "5", fill: "#5E3B1E" }),
          /* @__PURE__ */ a("ellipse", { cx: "20", cy: "7.6", rx: "15", ry: "4.4", fill: "#7B5128" }),
          /* @__PURE__ */ a("ellipse", { cx: "20", cy: "7.2", rx: "6.5", ry: "2.3", fill: "#24150a" }),
          /* @__PURE__ */ a("circle", { cx: "9", cy: "8", r: "1.1", fill: "#9A6A38" }),
          /* @__PURE__ */ a("circle", { cx: "31", cy: "8.6", r: "1.3", fill: "#9A6A38" }),
          /* @__PURE__ */ a("circle", { cx: "26", cy: "5.6", r: ".9", fill: "#9A6A38" })
        ] }),
        [0, 1, 2, 3, 4].map((n) => /* @__PURE__ */ a("i", { className: "crumb", style: { "--dx": `${(n - 2) * 8 + (n % 2 ? 3 : -3)}px`, "--dy": `${-14 - n % 3 * 5}px`, animationDelay: `${n * 0.03}s` } }, n))
      ] }),
      /* @__PURE__ */ a("div", { className: "worm", ref: Ee, "data-state": "up", style: { translate: `${Xe.current.x - 20}px ${Xe.current.y - 50}px` }, "aria-hidden": "true", children: /* @__PURE__ */ a("div", { className: "wormclip", children: /* @__PURE__ */ r("svg", { className: "wormbody", viewBox: "0 0 14 32", children: [
        /* @__PURE__ */ a("circle", { className: "seg", style: { "--i": 0 }, cx: "7", cy: "30.0", r: "1.3", fill: "#F9A8D4", stroke: "#F472B6", strokeWidth: ".5" }),
        /* @__PURE__ */ a("circle", { className: "seg", style: { "--i": 1 }, cx: "7", cy: "27.1", r: "1.9", fill: "#F7A0CD", stroke: "#F472B6", strokeWidth: ".5" }),
        /* @__PURE__ */ a("circle", { className: "seg", style: { "--i": 2 }, cx: "7", cy: "24.2", r: "2.4", fill: "#F9A8D4", stroke: "#F472B6", strokeWidth: ".5" }),
        /* @__PURE__ */ a("circle", { className: "seg", style: { "--i": 3 }, cx: "7", cy: "21.3", r: "2.7", fill: "#F7A0CD", stroke: "#F472B6", strokeWidth: ".5" }),
        /* @__PURE__ */ a("circle", { className: "seg", style: { "--i": 4 }, cx: "7", cy: "18.4", r: "2.9", fill: "#F9A8D4", stroke: "#F472B6", strokeWidth: ".5" }),
        /* @__PURE__ */ a("circle", { className: "seg", style: { "--i": 5 }, cx: "7", cy: "15.5", r: "2.9", fill: "#F7A0CD", stroke: "#F472B6", strokeWidth: ".5" }),
        /* @__PURE__ */ a("circle", { className: "seg", style: { "--i": 6 }, cx: "7", cy: "12.6", r: "2.8", fill: "#F9A8D4", stroke: "#F472B6", strokeWidth: ".5" }),
        /* @__PURE__ */ a("circle", { className: "seg", style: { "--i": 7 }, cx: "7", cy: "9.7", r: "2.7", fill: "#F7A0CD", stroke: "#F472B6", strokeWidth: ".5" }),
        /* @__PURE__ */ a("circle", { className: "seg", style: { "--i": 8 }, cx: "7", cy: "6.8", r: "2.6", fill: "#F9A8D4", stroke: "#F472B6", strokeWidth: ".5" }),
        /* @__PURE__ */ r("g", { className: "seg wormhead", style: { "--i": 9 }, children: [
          /* @__PURE__ */ a("circle", { cx: "7", cy: "4.4", r: "3.3", fill: "#F472B6" }),
          /* @__PURE__ */ a("circle", { cx: "8.4", cy: "3.6", r: ".85", fill: "#3B1D06" })
        ] })
      ] }) }) }),
      /* @__PURE__ */ r("div", { className: "albareact", ref: ka, "data-state": "off", "aria-hidden": "true", children: [
        /* @__PURE__ */ a("i", { children: "♥" }),
        /* @__PURE__ */ a("i", { children: "★" }),
        /* @__PURE__ */ a("i", { children: "♥" })
      ] })
    ] }) : null,
    ya > 6 ? /* @__PURE__ */ r("small", { className: "chickmore", children: [
      "+",
      ya - 6
    ] }) : null,
    /* @__PURE__ */ a("div", { className: "slimes", ref: _a, "aria-hidden": "true" }),
    Et && Me.current ? /* @__PURE__ */ r(ea, { children: [
      /* @__PURE__ */ a("div", { className: "snail", ref: ke, "data-state": "crawl", style: { translate: `${Me.current.x - 17}px ${Me.current.y - 11}px`, scale: wa.current < 0 ? "-1 1" : "1 1" }, "aria-hidden": "true", children: /* @__PURE__ */ r("svg", { viewBox: "0 0 40 26", width: "34", height: "22", children: [
        /* @__PURE__ */ a("path", { className: "sfoot", d: "M3 22 Q1.5 19 6 18.4 L26 17.6 Q30 17.4 31.4 13.4 Q32.4 9.8 35 10.6 Q37.4 12 35.8 16.6 Q33.6 22.4 28 23 L6 23 Q3.6 23 3 22 Z", fill: "#CDBB96", stroke: "#9C8A63", strokeWidth: ".6" }),
        /* @__PURE__ */ r("g", { className: "sshell", children: [
          /* @__PURE__ */ a("circle", { cx: "16", cy: "12", r: "8.6", fill: "#B9703A", stroke: "#7E4722", strokeWidth: ".7" }),
          /* @__PURE__ */ a("path", { d: "M16.4 12.2 a1.9 1.9 0 1 1 2.6 -1.7 a4.3 4.3 0 1 1 -6.6 3.9 a6.5 6.5 0 1 1 10.2 -5.2", fill: "none", stroke: "#F0C38E", strokeWidth: "1.1", strokeLinecap: "round" })
        ] }),
        /* @__PURE__ */ r("g", { className: "stent", children: [
          /* @__PURE__ */ a("path", { d: "M34.2 11 Q35.6 6 37.6 4.4", stroke: "#9C8A63", strokeWidth: "1", fill: "none", strokeLinecap: "round" }),
          /* @__PURE__ */ a("circle", { cx: "37.7", cy: "4.2", r: "1.15", fill: "#3B1D06" }),
          /* @__PURE__ */ a("path", { d: "M32.6 10.6 Q32.4 5.4 33.5 3.6", stroke: "#9C8A63", strokeWidth: "1", fill: "none", strokeLinecap: "round" }),
          /* @__PURE__ */ a("circle", { cx: "33.6", cy: "3.3", r: "1.15", fill: "#3B1D06" })
        ] })
      ] }) }),
      k ? /* @__PURE__ */ a("div", { ref: Na, className: "teaser snailteaser", children: k }) : null
    ] }) : null,
    gt ? /* @__PURE__ */ r(ea, { children: [
      /* @__PURE__ */ a("div", { className: "albabug", ref: Ta, "data-state": "fly", style: { translate: "-80px -80px" }, "aria-hidden": "true", children: gt === "bee" ? /* @__PURE__ */ r("svg", { viewBox: "0 0 24 24", width: "18", height: "18", children: [
        /* @__PURE__ */ a("ellipse", { className: "wing", cx: "8", cy: "8", rx: "3.6", ry: "2.4", fill: "#fff", opacity: ".75" }),
        /* @__PURE__ */ a("ellipse", { className: "wing", cx: "16", cy: "8", rx: "3.6", ry: "2.4", fill: "#fff", opacity: ".75" }),
        /* @__PURE__ */ a("ellipse", { cx: "12", cy: "13", rx: "5.2", ry: "4.2", fill: "#FDE047" }),
        /* @__PURE__ */ a("path", { d: "M7.2 10.5 H16.8 M7 13 H17 M7.6 15.5 H16.4", stroke: "#3B1D06", strokeWidth: "1.3" })
      ] }) : /* @__PURE__ */ r("svg", { viewBox: "0 0 24 24", width: "22", height: "22", children: [
        /* @__PURE__ */ r("g", { className: "bwing bwl", children: [
          /* @__PURE__ */ a("path", { d: "M12 9 C8 2 2 4 3.5 9 C4.6 12.6 9 11.6 12 9 Z", fill: "#F472B6" }),
          /* @__PURE__ */ a("path", { d: "M12 9 C8.5 15 3.5 15.4 4.6 19 C5.8 22.7 10 20 12 15 Z", fill: "#A78BFA" })
        ] }),
        /* @__PURE__ */ r("g", { className: "bwing bwr", children: [
          /* @__PURE__ */ a("path", { d: "M12 9 C16 2 22 4 20.5 9 C19.4 12.6 15 11.6 12 9 Z", fill: "#F9A8D4" }),
          /* @__PURE__ */ a("path", { d: "M12 9 C15.5 15 20.5 15.4 19.4 19 C18.2 22.7 14 20 12 15 Z", fill: "#C4B5FD" })
        ] }),
        /* @__PURE__ */ a("path", { d: "M12 5.4 V18 M12 6 Q10.4 3.4 9.4 3 M12 6 Q13.6 3.4 14.6 3", stroke: "#3B1D06", strokeWidth: "1.1", fill: "none", strokeLinecap: "round" })
      ] }) }),
      /* @__PURE__ */ r("div", { className: "albareact", ref: Ga, "data-state": "off", "aria-hidden": "true", children: [
        /* @__PURE__ */ a("i", { children: "♥" }),
        /* @__PURE__ */ a("i", { children: "★" }),
        /* @__PURE__ */ a("i", { children: "♥" })
      ] })
    ] }) : null
  ] });
}
const Oe = { since: 0, gen: "" }, bi = 8 * 60 * 1e3;
function Kt() {
  Oe.since = 0;
  try {
    localStorage.removeItem("alba.run");
  } catch {
  }
}
function Vn() {
  if (!Oe.since)
    try {
      const e = JSON.parse(localStorage.getItem("alba.run") || "null");
      e != null && e.since && (Oe.since = e.since, Oe.gen = e.gen || "");
    } catch {
    }
  return Oe.since && Date.now() - Oe.since < bi ? !0 : (Oe.since = 0, !1);
}
function wi() {
  var Ze, Va, La, Ka, Pa, Y, ya, _e;
  const { t: e, lang: p } = et();
  _r();
  const { cfg: u, save: C } = Ft(), [o, y] = B(() => {
    try {
      return localStorage.getItem("alba.tab") ?? "oggi";
    } catch {
      return "oggi";
    }
  }), [G, _] = nn(), [S, j] = B(!1), [x, ee] = B(!1), de = mt(), [V, ue] = B(() => Vn()), [re, la] = B(""), [Ce, za] = B({}), [qe, ta] = B(!1), J = u.schedule ?? { time: "08:00", days: [1, 2, 3, 4, 5] }, na = (d) => {
    try {
      return new Intl.DateTimeFormat(p, { weekday: "short" }).format(new Date(2024, 0, d));
    } catch {
      return String(d);
    }
  }, fa = J.days.join() === "1,2,3,4,5" ? e.bannerDays : J.days.length === 7 ? "7/7" : J.days.map(na).join(" "), Se = (d) => C({ ...u, schedule: { time: d.time, days: [...d.days].sort((A, H) => A - H) } }), Ve = I(null), da = I(null), [xa, Ua] = B(0), Ra = () => {
    const d = da.current, A = d == null ? void 0 : d.closest(".topbar");
    if (d && A) {
      const H = d.getBoundingClientRect(), Q = A.getBoundingClientRect();
      Ua(Math.min(Math.max(H.left + H.width / 2 - Q.left, 161), Math.max(Q.width - 161, 161)));
    }
    ta((H) => !H);
  };
  ae(() => {
    if (!qe) return;
    const d = (A) => {
      var Q;
      const H = A.target;
      Ve.current && !Ve.current.contains(H) && !((Q = H.closest) != null && Q.call(H, ".st.sched")) && ta(!1);
    };
    return document.addEventListener("mousedown", d), () => document.removeEventListener("mousedown", d);
  }, [qe]);
  const me = (d) => {
    d || (Oe.since = 0), ue(d);
  }, fe = async () => {
    var d;
    Oe.gen = ((d = u.brief) == null ? void 0 : d.generatedAt) ?? "", Oe.since = Date.now();
    try {
      localStorage.setItem("alba.run", JSON.stringify(Oe));
    } catch {
    }
    me(!0), la("");
    try {
      const A = await de.post("/apps/alba/api/run-brief", {});
      if (A && A.ok === !1) throw new Error(String(A.error || "error"));
    } catch (A) {
      Kt(), me(!1), la(String((A == null ? void 0 : A.message) || A).slice(0, 160));
      return;
    }
  };
  ae(() => {
    if (!V) return;
    const d = setInterval(() => {
      Vn() || ue(!1);
    }, 5e3);
    return () => clearInterval(d);
  }, [V]), ae(() => {
    let d = !0;
    const A = async () => {
      var Q;
      try {
        const ze = await de.get("/apps/alba/api/run-status");
        if (!d || !ze || !ze.known) return;
        za({ staleSources: !!ze.staleSources, healthFailed: !!ze.healthFailed }), ze.running ? (Oe.since || (Oe.since = Date.now(), Oe.gen = ((Q = u.brief) == null ? void 0 : Q.generatedAt) ?? ""), ue(!0)) : Oe.since && Date.now() - Oe.since > 2e4 && (Kt(), ue(!1));
      } catch {
      }
    };
    A();
    const H = setInterval(A, 4e3);
    return () => {
      d = !1, clearInterval(H);
    };
  }, []), ae(() => {
    var d;
    V && (((d = u.brief) == null ? void 0 : d.generatedAt) ?? "") !== Oe.gen && (Kt(), ue(!1));
  }, [(Ze = u.brief) == null ? void 0 : Ze.generatedAt, V]);
  const [Ke, He] = B(""), R = I(null), Ye = I({}), ye = I(null), W = I(!1), [Ie, De] = B(null), i = I(null), $ = () => {
    var H;
    const d = (H = i.current) == null ? void 0 : H.firstElementChild, A = R.current;
    !d || !A || j(d.getBoundingClientRect().left < A.getBoundingClientRect().right + 16);
  }, D = uo(u), K = o === "connessioni", ge = ba.filter((d) => (u.accounts[d.key] ?? []).length).length, Re = K && D.length && !D.includes(G) ? D[0] : G === Ue || D.includes(G) ? G : Ue;
  ae(() => {
    K && D.length && !D.includes(G) && _(D[0]);
  }, [K, D.join("|"), G]);
  const pa = (((Va = u.brief) == null ? void 0 : Va.sources) ?? []).map((d) => ba.find((A) => A.key === d.toLowerCase())).filter(Boolean), Qe = (d) => d === Ue ? "#64748B" : yt(u, d);
  ae(() => {
    const d = (A) => {
      if (A.metaKey || A.ctrlKey || A.altKey) return;
      const H = A.target;
      if (H && (/INPUT|SELECT|TEXTAREA/.test(H.tagName) || H.isContentEditable) || !/^[0-9]$/.test(A.key)) return;
      const Q = Number(A.key);
      Q === 0 ? _(Ue) : D[Q - 1] && _(D[Q - 1]);
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [D.join("|")]);
  const at = (d, A) => {
    if (!K || d.button !== 0) return;
    const H = D.indexOf(A), Q = D.map((qa) => {
      var Aa;
      return ((Aa = Ye.current[qa]) == null ? void 0 : Aa.getBoundingClientRect().left) ?? 0;
    }), ze = Q.length > 1 ? Math.abs(Q[1] - Q[0]) : 42;
    ye.current = { sp: A, from: H, startX: d.clientX, step: ze, n: D.length, started: !1, target: H };
    try {
      d.currentTarget.setPointerCapture(d.pointerId);
    } catch {
    }
  }, tt = (d) => {
    const A = ye.current;
    if (!A) return;
    const H = d.clientX - A.startX;
    if (!A.started) {
      if (Math.abs(H) < 5) return;
      A.started = !0;
    }
    A.target = Math.max(0, Math.min(A.n - 1, A.from + Math.round(H / A.step))), De({ sp: A.sp, from: A.from, dx: H, target: A.target, step: A.step });
  }, Ne = () => {
    const d = ye.current;
    if (ye.current = null, De(null), !d || !d.started || (W.current = !0, setTimeout(() => {
      W.current = !1;
    }, 0), d.target === d.from)) return;
    const A = D.slice();
    A.splice(d.from, 1), A.splice(d.target, 0, d.sp);
    const H = A.filter((Q) => u.spaces.includes(Q));
    C({ ...u, spaces: [...H, ...u.spaces.filter((Q) => !H.includes(Q))] });
  };
  ae(() => {
    if (!Ie) return;
    const d = (A) => {
      A.key === "Escape" && (ye.current = null, De(null));
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [!!Ie]);
  const va = (d) => Ie ? d === Ie.from ? { transform: `translateX(${Ie.dx}px) scale(1.1)`, transition: "none", zIndex: 5, boxShadow: "0 10px 24px rgba(0,0,0,.45)", cursor: "grabbing" } : { transform: `translateX(${Ie.from < d && d <= Ie.target ? -Ie.step : Ie.target <= d && d < Ie.from ? Ie.step : 0}px)`, transition: "transform .18s cubic-bezier(.2,.8,.2,1)" } : {}, ua = () => {
    const d = Ke.trim();
    !d || u.spaces.includes(d) || (C({ ...u, spaces: [...u.spaces, d] }), _(d), He(""), ee(!1));
  };
  ae(() => {
    K || ee(!1);
  }, [K]), ae(() => {
    if (!x) return;
    const d = (H) => {
      R.current && !R.current.contains(H.target) && ee(!1);
    }, A = (H) => {
      H.key === "Escape" && ee(!1);
    };
    return document.addEventListener("mousedown", d), window.addEventListener("keydown", A), () => {
      document.removeEventListener("mousedown", d), window.removeEventListener("keydown", A);
    };
  }, [x]);
  const [Ea, oa] = B(null), je = (La = u.brief) == null ? void 0 : La.generatedAt;
  ae(() => {
    var A;
    if (!je || String(((A = u.brief) == null ? void 0 : A.caption) ?? "").toUpperCase().startsWith("ESEMPIO")) return;
    let d = "";
    try {
      d = localStorage.getItem("alba.seenBrief") ?? "";
    } catch {
    }
    if (d !== je) {
      try {
        localStorage.setItem("alba.seenBrief", je);
      } catch {
      }
      d && u.notifyOs === !1 && Date.now() - Date.parse(je) < 6 * 36e5 && oa(je);
    }
  }, [je]), ae(() => {
    if (!Ea) return;
    const d = setTimeout(() => oa(null), 4e4), A = (H) => {
      H.key === "Escape" && oa(null);
    };
    return window.addEventListener("keydown", A), () => {
      clearTimeout(d), window.removeEventListener("keydown", A);
    };
  }, [Ea]);
  const ie = (d) => {
    d === "oggi" && o === "connessioni" && _(Ue), y(d);
    try {
      localStorage.setItem("alba.tab", d);
    } catch {
    }
  };
  return /* @__PURE__ */ r(
    Kr,
    {
      overlay: /* @__PURE__ */ r(ea, { children: [
        Ea && u.brief ? /* @__PURE__ */ r("aside", { className: "briefpop", role: "status", "aria-live": "polite", children: [
          /* @__PURE__ */ r("div", { className: "bp-head", children: [
            /* @__PURE__ */ a(Nt, { size: 15 }),
            /* @__PURE__ */ a("b", { children: e.toastTitle }),
            /* @__PURE__ */ a("span", { children: [u.brief.weekday, u.brief.dateLabel].filter(Boolean).join(" · ") }),
            /* @__PURE__ */ a("button", { className: "bp-x", "aria-label": e.toastClose, title: e.toastClose, onClick: () => oa(null), children: "×" })
          ] }),
          u.brief.headline ? /* @__PURE__ */ a("p", { className: "bp-title", children: u.brief.headline }) : null,
          /* @__PURE__ */ r("div", { className: "bp-chips", children: [
            (((Ka = u.brief.updates) == null ? void 0 : Ka.length) ?? 0) > 0 ? /* @__PURE__ */ r("span", { children: [
              /* @__PURE__ */ a("b", { children: u.brief.updates.length }),
              " ",
              e.toastUpdates
            ] }) : null,
            (u.tasks ?? []).filter((d) => d.status === "open").length > 0 ? /* @__PURE__ */ r("span", { children: [
              /* @__PURE__ */ a("b", { children: (u.tasks ?? []).filter((d) => d.status === "open").length }),
              " ",
              e.toastTodo
            ] }) : null,
            (((Pa = u.brief.reminders) == null ? void 0 : Pa.length) ?? 0) > 0 ? /* @__PURE__ */ r("span", { children: [
              /* @__PURE__ */ a("b", { children: u.brief.reminders.length }),
              " ",
              e.toastReminders
            ] }) : null
          ] }),
          /* @__PURE__ */ a("ul", { className: "bp-list", children: (u.brief.updates ?? []).slice(0, 3).map((d, A) => {
            const H = ba.find((ze) => ze.key === d.source), Q = H == null ? void 0 : H.Icon;
            return /* @__PURE__ */ r("li", { children: [
              /* @__PURE__ */ a("i", { style: { color: H == null ? void 0 : H.color, background: H ? H.color + "22" : void 0 }, children: Q ? /* @__PURE__ */ a(Q, { size: 14 }) : null }),
              /* @__PURE__ */ r("span", { children: [
                d.title,
                d.space ? /* @__PURE__ */ r("em", { children: [
                  /* @__PURE__ */ a("s", { style: { background: yt(u, d.space) } }),
                  d.space
                ] }) : null
              ] })
            ] }, A);
          }) }),
          (((Y = u.brief.updates) == null ? void 0 : Y.length) ?? 0) > 3 ? /* @__PURE__ */ r("div", { className: "bp-more", children: [
            "+",
            (((ya = u.brief.updates) == null ? void 0 : ya.length) ?? 0) - 3,
            " ",
            e.toastMore
          ] }) : null,
          /* @__PURE__ */ r("div", { className: "bp-actions", children: [
            /* @__PURE__ */ a("button", { className: "ghost", onClick: () => oa(null), children: e.toastLater }),
            /* @__PURE__ */ a("button", { className: "talk", onClick: () => {
              ie("oggi"), oa(null);
            }, children: e.toastOpen })
          ] }),
          /* @__PURE__ */ a("div", { className: "bp-bar", children: /* @__PURE__ */ a("i", {}) })
        ] }, Ea) : null,
        /* @__PURE__ */ a(gi, { roam: o === "connessioni", gutter: o === "oggi" }),
        /* @__PURE__ */ r("div", { className: "dock" + (K ? " edit" : "") + (Ie ? " dragging-any" : ""), ref: R, onMouseEnter: $, onMouseMove: $, onMouseLeave: () => j(!1), children: [
          x ? /* @__PURE__ */ r("div", { className: "dockpop", children: [
            /* @__PURE__ */ a("input", { className: "newspace", autoFocus: !0, value: Ke, onChange: (d) => He(d.target.value), onKeyDown: (d) => d.key === "Enter" && ua(), placeholder: e.newSpace }),
            /* @__PURE__ */ a("button", { className: "ib", title: e.add, onClick: ua, children: /* @__PURE__ */ a(Tt, { size: 16 }) })
          ] }) : null,
          /* @__PURE__ */ a("button", { className: "ichip side" + (o === "oggi" ? " on" : ""), style: o === "oggi" ? { background: "var(--accent)" } : void 0, "data-tip": e.today, "aria-label": e.today, onClick: () => ie("oggi"), children: /* @__PURE__ */ a(Nt, { size: 18 }) }),
          /* @__PURE__ */ a("span", { className: "sep" }),
          K ? null : /* @__PURE__ */ a("button", { "data-all": "1", className: "ichip" + (Re === Ue ? " on" : ""), style: { "--c": Qe(Ue), ...Re === Ue ? { background: Qe(Ue) } : {} }, "data-tip": e.all, "aria-label": e.all, onClick: () => _(Ue), children: /* @__PURE__ */ a(Or, { size: 18 }) }),
          D.map((d, A) => {
            const H = no(u, d);
            return /* @__PURE__ */ a(
              "button",
              {
                ref: (Q) => {
                  Ye.current[d] = Q;
                },
                className: "ichip" + (Re === d ? " on" : ""),
                style: { "--c": Qe(d), ...Re === d ? { background: Qe(d) } : { color: Qe(d) }, ...va(A) },
                "data-tip": d,
                "aria-label": d,
                onPointerDown: (Q) => at(Q, d),
                onPointerMove: tt,
                onPointerUp: Ne,
                onPointerCancel: Ne,
                onClick: () => {
                  W.current || _(d);
                },
                children: /* @__PURE__ */ a(H, { size: 18 })
              },
              d
            );
          }),
          /* @__PURE__ */ a("div", { className: "addslot", "aria-hidden": !K, children: /* @__PURE__ */ a("button", { className: "ichip add" + (x ? " on" : ""), tabIndex: K ? 0 : -1, "data-tip": e.newSpace, "aria-label": e.newSpace, onClick: () => ee((d) => !d), children: /* @__PURE__ */ a(Tt, { size: 16 }) }) }),
          /* @__PURE__ */ a("span", { className: "sep" }),
          /* @__PURE__ */ a("button", { className: "ichip side" + (o === "connessioni" ? " on" : ""), style: o === "connessioni" ? { background: "var(--accent)" } : void 0, "data-tip": e.connections, "aria-label": e.connections, onClick: () => ie("connessioni"), children: /* @__PURE__ */ a(xr, { size: 16 }) })
        ] })
      ] }),
      children: [
        /* @__PURE__ */ r("div", { className: "topbar", children: [
          /* @__PURE__ */ r("div", { className: "banner", style: { "--grad": Br((_e = u.brief) == null ? void 0 : _e.generatedAt) }, children: [
            /* @__PURE__ */ r("div", { className: "bt", children: [
              /* @__PURE__ */ a(Nt, { size: 20 }),
              /* @__PURE__ */ a("b", { children: "Alba" }),
              /* @__PURE__ */ r("small", { children: [
                "v",
                "1.52.2"
              ] }),
              /* @__PURE__ */ a("span", { className: "bs", children: e.bannerSub }),
              /* @__PURE__ */ r("button", { className: "tabbtn refresh" + (V ? " spin" : ""), disabled: V, onClick: fe, children: [
                (() => {
                  const d = Ia("RefreshCw");
                  return d ? /* @__PURE__ */ a(d, { size: 14 }) : null;
                })(),
                V ? e.regenOn : re ? e.regenErr : e.regen
              ] }),
              re ? /* @__PURE__ */ a("span", { className: "bs", style: { color: "#f87171", fontSize: 11 }, children: re }) : null,
              !V && Ce.staleSources ? /* @__PURE__ */ a("span", { className: "bs", style: { color: "#fbbf24", fontSize: 11 }, children: e.staleSources }) : null,
              !V && Ce.healthFailed ? /* @__PURE__ */ a("span", { className: "bs", style: { color: "#f87171", fontSize: 11 }, children: e.healthFailed }) : null
            ] }),
            /* @__PURE__ */ r("div", { className: "stats2", children: [
              /* @__PURE__ */ r("button", { type: "button", ref: da, className: "st sched", title: e.schedTitle, onClick: Ra, children: [
                /* @__PURE__ */ a("b", { children: J.time }),
                " ",
                fa
              ] }),
              /* @__PURE__ */ r("span", { className: "st", children: [
                /* @__PURE__ */ a("b", { children: $r(u) }),
                e.bannerAccounts
              ] }),
              /* @__PURE__ */ r("span", { className: "st", children: [
                /* @__PURE__ */ r("b", { children: [
                  ge,
                  "/",
                  ba.length
                ] }),
                e.bannerApps
              ] }),
              /* @__PURE__ */ r("span", { className: "st", children: [
                /* @__PURE__ */ a("b", { children: u.spaces.length }),
                e.bannerSpaces
              ] })
            ] })
          ] }),
          qe ? /* @__PURE__ */ r("div", { className: "schedpop", ref: Ve, style: { left: xa }, children: [
            /* @__PURE__ */ a("h4", { children: e.schedTitle }),
            /* @__PURE__ */ r("label", { style: { display: "flex", gap: 8, alignItems: "center", fontSize: 12 }, children: [
              e.schedTime,
              /* @__PURE__ */ a("select", { value: J.time.slice(0, 2), onChange: (d) => Se({ ...J, time: d.target.value + ":" + J.time.slice(3, 5) }), children: Array.from({ length: 24 }, (d, A) => String(A).padStart(2, "0")).map((d) => /* @__PURE__ */ a("option", { value: d, children: d }, d)) }),
              ":",
              /* @__PURE__ */ a("select", { value: J.time.slice(3, 5), onChange: (d) => Se({ ...J, time: J.time.slice(0, 2) + ":" + d.target.value }), children: Array.from({ length: 12 }, (d, A) => String(A * 5).padStart(2, "0")).concat(/^\d\d$/.test(J.time.slice(3, 5)) && Number(J.time.slice(3, 5)) % 5 ? [J.time.slice(3, 5)] : []).map((d) => /* @__PURE__ */ a("option", { value: d, children: d }, d)) })
            ] }),
            /* @__PURE__ */ a("div", { className: "days", children: [1, 2, 3, 4, 5, 6, 7].map((d) => /* @__PURE__ */ a("button", { className: J.days.includes(d) ? "on" : "", onClick: () => {
              const A = J.days.includes(d);
              A && J.days.length === 1 || Se({ ...J, days: A ? J.days.filter((H) => H !== d) : [...J.days, d] });
            }, children: na(d) }, d)) }),
            /* @__PURE__ */ a("p", { children: e.schedHint })
          ] }) : null
        ] }),
        /* @__PURE__ */ a("div", { className: "swap page", children: /* @__PURE__ */ a("div", { className: "pageswap", children: o === "connessioni" ? /* @__PURE__ */ a(si, {}) : /* @__PURE__ */ a(ni, {}) }, o) }, o),
        /* @__PURE__ */ a("div", { ref: i, className: "foot" + (S ? " hide" : ""), children: o === "oggi" && u.brief ? /* @__PURE__ */ r(ea, { children: [
          /* @__PURE__ */ a("span", { children: e.footMade }),
          pa.length === 0 ? /* @__PURE__ */ a("span", { className: "s", children: e.footApps }) : null,
          pa.map(({ key: d, name: A, Icon: H, color: Q }, ze) => /* @__PURE__ */ r("span", { className: "s", children: [
            /* @__PURE__ */ a(H, { size: 14, style: { color: Q } }),
            A,
            ze < pa.length - 1 ? " ·" : ""
          ] }, d))
        ] }) : null })
      ]
    }
  );
}
export {
  wi as default
};
