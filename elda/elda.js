/* Syntax highlighting for Elda code blocks, as a highlight.js language.
   Code blocks are written as  <pre><code class="language-elda">...</code></pre> */

(function () {
  "use strict";

  var KEYWORDS = ["case", "receive", "after", "try", "catch", "end", "fun", "when",
                  "begin", "maybe", "else", "and", "or", "not", "xor",
                  "band", "bor", "bxor", "bnot", "bsl", "bsr",
                  "module", "behaviour", "behavior", "pub"];
  var BUILTINS = ["print", "inspect", "input"];
  // Words followed by "(" that are not function calls.
  var NOT_CALLS = KEYWORDS.concat(BUILTINS).join("|");

  function elda(hljs) {
    var ESCAPE = { scope: "char.escape", match: /\\(?:[0-7]{1,3}|x\{[0-9a-fA-F]+\}|x[0-9a-fA-F]{2}|\^.|.)/ };

    return {
      name: "Elda",
      aliases: ["elda"],
      keywords: {
        keyword: KEYWORDS,
        literal: ["true", "false"],
        built_in: BUILTINS
      },
      contains: [
        // "# text", "###", "#" at the end of a line. "#{" is a map.
        { scope: "comment", begin: /#(?=[\s#]|$)/, end: /$/ },
        // "text with ~p placeholders"
        {
          scope: "string", begin: /"/, end: /"/,
          contains: [ESCAPE, { scope: "subst", match: /~[-0-9.*]*[tlk]*[a-zA-Z~#+]/ }]
        },
        // $a, $\n
        { scope: "string", match: /\$(?:\\(?:[0-7]{1,3}|x[0-9a-fA-F]{2}|\^.|.)|.)/ },
        // 'quoted atom'
        { scope: "symbol", begin: /'/, end: /'/, contains: [ESCAPE] },
        // 16#FF, 3.14, 42
        { scope: "number", match: /\b\d+#[0-9a-zA-Z]+\b|\b\d+(?:\.\d+(?:[eE][-+]?\d+)?)?\b/ },
        // ?MODULE, ?LINE ...
        { scope: "meta", match: /\?[A-Z_][A-Za-z0-9_]*/ },
        // pub name(   at the start of a line: a function definition
        {
          match: [/^pub/, /\s+/, /[a-z][a-zA-Z0-9_@]*(?=\s*\()/],
          scope: { 1: "keyword", 3: "title.function" }
        },
        // name(   at the start of a line: a function definition (private)
        {
          scope: "title.function",
          match: new RegExp("^(?!(?:" + NOT_CALLS + ")\\b)[a-z][a-zA-Z0-9_@]*(?=\\s*\\()")
        },
        // Variables start with an uppercase letter or _
        { scope: "variable", match: /\b[A-Z_][a-zA-Z0-9_@]*/ }
      ]
    };
  }

  function start() {
    if (!window.hljs) return;               // highlighting is optional
    window.hljs.registerLanguage("elda", elda);
    window.hljs.configure({ ignoreUnescapedHTML: true });
    window.hljs.highlightAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
