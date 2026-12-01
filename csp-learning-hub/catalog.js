/* Stable resource ids; Chinese fields are optional word hints only. */
window.CSP_CATEGORIES = [
  {
    "id": "all",
    "name": "All resources",
    "en": "All resources",
    "icon": "grid",
    "zh": "全部资源"
  },
  {
    "id": "data",
    "name": "Data & information",
    "en": "Data & information",
    "icon": "binary",
    "color": "purple",
    "zh": "数据与信息"
  },
  {
    "id": "network",
    "name": "Networks & the internet",
    "en": "Networks & the internet",
    "icon": "network",
    "color": "blue",
    "zh": "网络与互联网"
  },
  {
    "id": "programming",
    "name": "Algorithms & programming",
    "en": "Algorithms & programming",
    "icon": "code",
    "color": "orange",
    "zh": "算法与编程"
  },
  {
    "id": "vocabulary",
    "name": "CSP vocabulary",
    "en": "CSP vocabulary",
    "icon": "book",
    "color": "green",
    "zh": "核心词汇"
  }
];
window.CSP_LESSONS = [
  {
    "id": "binary",
    "category": "data",
    "title": "Binary numbers",
    "en": "Binary numbers",
    "description": "Flip bits, explore place values, convert between bases and test your understanding.",
    "path": "lessons/binary/index.html",
    "type": "Interactive lab",
    "meta": "8-bit model · 10 quiz questions",
    "tags": [
      "bit",
      "binary",
      "overflow"
    ],
    "level": "Foundation",
    "symbol": "01",
    "zh": "二进制"
  },
  {
    "id": "encoding",
    "category": "data",
    "title": "Data encoding",
    "en": "Data encoding",
    "description": "Explore how text, images and sound become data that computers can store.",
    "path": "lessons/encoding/index.html",
    "type": "Interactive lab",
    "meta": "Text · Digitization · Images · Sound",
    "tags": [
      "ASCII",
      "encoding",
      "image",
      "sound"
    ],
    "level": "Foundation",
    "symbol": "Aa",
    "links": [
      {
        "title": "Text",
        "path": "lessons/encoding/text.html"
      },
      {
        "title": "Digitization",
        "path": "lessons/encoding/digitization.html"
      },
      {
        "title": "Images",
        "path": "lessons/encoding/image.html"
      },
      {
        "title": "Sound",
        "path": "lessons/encoding/sound.html"
      }
    ],
    "zh": "数据编码"
  },
  {
    "id": "compression",
    "category": "data",
    "title": "Data compression",
    "en": "Data compression",
    "description": "Try run-length encoding and compare file size with lossless and lossy compression.",
    "path": "lessons/compression/index.html",
    "type": "Interactive lab",
    "meta": "RLE · Lossless & lossy",
    "tags": [
      "RLE",
      "compression",
      "lossless",
      "lossy"
    ],
    "level": "Explore",
    "symbol": "↤↦",
    "zh": "数据压缩"
  },
  {
    "id": "network-vocabulary",
    "category": "network",
    "title": "Network vocabulary",
    "en": "Network vocabulary",
    "description": "Learn networking terms and connect the ideas through hands-on network experiments.",
    "path": "lessons/network-vocabulary/index.html",
    "type": "Word practice",
    "meta": "26 terms · Interactive network lab",
    "tags": [
      "IP",
      "DNS",
      "TCP",
      "router",
      "internet"
    ],
    "level": "Foundation",
    "symbol": "www",
    "zh": "网络词汇"
  },
  {
    "id": "network-media",
    "category": "network",
    "title": "Wires, cables & Wi-Fi",
    "en": "Wires, cables & Wi-Fi",
    "description": "Compare copper, fiber and wireless links, including signals, bandwidth and physical limits.",
    "path": "lessons/network-media/index.html",
    "type": "Interactive practice",
    "meta": "3 media · 12 practice tasks",
    "tags": [
      "WiFi",
      "bandwidth",
      "signal"
    ],
    "level": "Foundation",
    "symbol": "↗",
    "zh": "传输介质"
  },
  {
    "id": "network-practice",
    "category": "network",
    "title": "Network practice",
    "en": "Network practice",
    "description": "Work through original practice and source questions with feedback and mistake review.",
    "path": "lessons/network-practice/index.html",
    "type": "Question bank",
    "meta": "15 concepts · 75 questions",
    "tags": [
      "packet",
      "fault tolerance"
    ],
    "level": "Review",
    "symbol": "N",
    "zh": "网络练习"
  },
  {
    "id": "html",
    "category": "network",
    "title": "Build your first website",
    "en": "HTML challenge",
    "description": "Learn HTML tags through a four-stage challenge with live page previews.",
    "path": "lessons/html/index.html",
    "type": "Build challenge",
    "meta": "20 minutes · Live HTML preview",
    "tags": [
      "HTML",
      "web"
    ],
    "level": "Foundation",
    "symbol": "</>",
    "zh": "网页"
  },
  {
    "id": "programming",
    "category": "programming",
    "title": "Program studio",
    "en": "Program studio",
    "description": "Connect variables, expressions, conditionals, loops and procedures in one review.",
    "path": "lessons/programming/index.html",
    "type": "Course review",
    "meta": "12 review units",
    "tags": [
      "programming",
      "algorithm"
    ],
    "level": "Review",
    "symbol": "{ }",
    "zh": "编程"
  },
  {
    "id": "logic",
    "category": "programming",
    "title": "Logic practice",
    "en": "Logic practice",
    "description": "Trace Boolean expressions and conditional statements with feedback on every question.",
    "path": "lessons/programming-labs/ap-csp-logic-practice.html",
    "type": "Question bank",
    "meta": "21 questions · Instant feedback",
    "tags": [
      "AND",
      "OR",
      "NOT",
      "boolean",
      "logic"
    ],
    "level": "Review",
    "symbol": "&&",
    "zh": "逻辑"
  },
  {
    "id": "lists",
    "category": "programming",
    "title": "Fruit basket lab",
    "en": "Fruit basket lab",
    "description": "Explore list operations and connect AP pseudocode with JavaScript.",
    "path": "lessons/programming-labs/fruit-list-lab.html",
    "type": "Interactive lab",
    "meta": "Concepts · Sandbox · Challenges",
    "tags": [
      "list",
      "array",
      "JavaScript"
    ],
    "level": "Foundation",
    "symbol": "[ ]",
    "zh": "列表"
  },
  {
    "id": "lists-steps",
    "category": "programming",
    "title": "Lists step by step",
    "en": "Lists step by step",
    "description": "Practice adding, removing and traversing items while following the code step by step.",
    "path": "lessons/programming-labs/ap_csp_list_vs_js_interactive_lab.html",
    "type": "Guided practice",
    "meta": "AP pseudocode ↔ JavaScript",
    "tags": [
      "list",
      "JavaScript",
      "append",
      "insert",
      "remove"
    ],
    "level": "Explore",
    "symbol": "i++",
    "zh": "列表操作"
  },
  {
    "id": "python-variables",
    "category": "programming",
    "title": "Python: variables",
    "en": "Python · variables",
    "description": "Start with naming, assignment and data types, then write your first Python programs.",
    "path": "lessons/programming-labs/python-variables-lesson-01.html",
    "type": "Coding practice",
    "meta": "Python 01 · Variables & assignment",
    "tags": [
      "Python",
      "variable"
    ],
    "level": "Foundation",
    "symbol": "x =",
    "zh": "变量"
  },
  {
    "id": "python-random",
    "category": "programming",
    "title": "Python: calculation & random",
    "en": "Python · calculation & random",
    "description": "Use arithmetic and random numbers to solve small programming problems.",
    "path": "lessons/programming-labs/python-calculation-random-lesson-02.html",
    "type": "Coding practice",
    "meta": "Python 02 · Calculation & random",
    "tags": [
      "Python",
      "random"
    ],
    "level": "Foundation",
    "symbol": "π",
    "zh": "随机数"
  },
  {
    "id": "python-conditions",
    "category": "programming",
    "title": "Python: conditions",
    "en": "Python · conditions",
    "description": "Explore if, elif and else and understand how programs make decisions.",
    "path": "lessons/programming-labs/python-conditions.html",
    "type": "Classroom lesson",
    "meta": "Python 03 · Conditions & branches",
    "tags": [
      "Python",
      "if",
      "elif",
      "else"
    ],
    "level": "Foundation",
    "symbol": "if",
    "zh": "条件判断"
  },
  {
    "id": "vocabulary",
    "category": "vocabulary",
    "title": "CSP vocabulary",
    "en": "CSP vocabulary",
    "description": "Build a working vocabulary through English definitions, examples and practice.",
    "path": "lessons/vocabulary/index.html",
    "type": "Word practice",
    "meta": "70 core terms · Word by word",
    "tags": [
      "vocabulary",
      "word"
    ],
    "level": "Foundation",
    "symbol": "Ab",
    "zh": "词汇"
  }
];
