import type { Question } from '../models/question.model';

export const QUESTION_BANK: Readonly<Record<string, readonly Question[]>> = {
  "css": [
    {
      "id": 1,
      "text": "What does CSS stand for?",
      "options": [
        "Computer Style Sheets",
        "Creative Style Sheets",
        "Cascading Style Sheets",
        "Colorful Style Sheets"
      ],
      "correctIndex": 2
    },
    {
      "id": 2,
      "text": "Which property changes text color?",
      "options": [
        "color",
        "font-style",
        "background",
        "display"
      ],
      "correctIndex": 0
    },
    {
      "id": 3,
      "text": "Which display enables Grid?",
      "options": [
        "block",
        "grid",
        "inline",
        "none"
      ],
      "correctIndex": 1
    },
    {
      "id": 4,
      "text": "Which property controls inner spacing?",
      "options": [
        "margin",
        "border",
        "padding",
        "outline"
      ],
      "correctIndex": 2
    },
    {
      "id": 5,
      "text": "Which unit is relative to root font size?",
      "options": [
        "px",
        "rem",
        "vh",
        "cm"
      ],
      "correctIndex": 1
    }
  ],
  "html": [
    {
      "id": 1,
      "text": "Which element represents a hyperlink?",
      "options": [
        "div",
        "a",
        "span",
        "p"
      ],
      "correctIndex": 1
    },
    {
      "id": 2,
      "text": "Which attribute describes an image?",
      "options": [
        "href",
        "src",
        "alt",
        "class"
      ],
      "correctIndex": 2
    },
    {
      "id": 3,
      "text": "Which element represents main content?",
      "options": [
        "main",
        "aside",
        "footer",
        "small"
      ],
      "correctIndex": 0
    }
  ],
  "javascript": [
    {
      "id": 1,
      "text": "Which keyword declares a block-scoped variable?",
      "options": [
        "var",
        "let",
        "function",
        "return"
      ],
      "correctIndex": 1
    },
    {
      "id": 2,
      "text": "Which method parses JSON?",
      "options": [
        "JSON.parse",
        "JSON.stringify",
        "Object.keys",
        "Array.from"
      ],
      "correctIndex": 0
    },
    {
      "id": 3,
      "text": "Which value represents intentional absence?",
      "options": [
        "true",
        "0",
        "null",
        "NaN"
      ],
      "correctIndex": 2
    }
  ],
  "react": [
    {
      "id": 1,
      "text": "Which hook manages local state?",
      "options": [
        "useEffect",
        "useState",
        "useRef",
        "useMemo"
      ],
      "correctIndex": 1
    },
    {
      "id": 2,
      "text": "What identifies list elements?",
      "options": [
        "key",
        "style",
        "title",
        "role"
      ],
      "correctIndex": 0
    },
    {
      "id": 3,
      "text": "Which syntax embeds expressions in JSX?",
      "options": [
        "[]",
        "()",
        "{}",
        "<>"
      ],
      "correctIndex": 2
    }
  ],
  "angular": [
    {
      "id": 1,
      "text": "Which function creates a writable signal?",
      "options": [
        "computed",
        "signal",
        "effect",
        "inject"
      ],
      "correctIndex": 1
    },
    {
      "id": 2,
      "text": "Which decorator defines a component?",
      "options": [
        "Component",
        "Pipe",
        "Injectable",
        "Directive"
      ],
      "correctIndex": 0
    },
    {
      "id": 3,
      "text": "Which block renders a collection?",
      "options": [
        "@if",
        "@switch",
        "@for",
        "@defer"
      ],
      "correctIndex": 2
    }
  ],
  "vue": [
    {
      "id": 1,
      "text": "Which function creates reactive refs?",
      "options": [
        "ref",
        "watch",
        "mount",
        "provide"
      ],
      "correctIndex": 0
    },
    {
      "id": 2,
      "text": "Which directive renders lists?",
      "options": [
        "v-if",
        "v-for",
        "v-show",
        "v-bind"
      ],
      "correctIndex": 1
    },
    {
      "id": 3,
      "text": "Which function derives reactive values?",
      "options": [
        "emit",
        "nextTick",
        "computed",
        "inject"
      ],
      "correctIndex": 2
    }
  ]
};
