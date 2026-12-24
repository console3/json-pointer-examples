# JSON Pointer examples in JavaScript

[简体中文](#中文练习) · [Sample JSON](sample.json) · [Runnable checks](examples.cjs) · [Watch the 42-second walkthrough](https://youtu.be/4l6_RKrOb8Y)

Which field does `/a/b` pick when a document contains **both** a nested key and a key named `a/b`? Try these 19 checks with Node.js 18 or newer. No package installation, network requests or account needed.

```sh
node examples.cjs
node examples.cjs '/a/b'
node examples.cjs '/a~1b/~0tag'
node examples.cjs '/orders/1/id'
```

The last three commands print `"nested b"`, `true` and `"9007199254740995"` after the test summary. The [fixture](sample.json) stores IDs and amounts as strings so the standard JavaScript parser preserves every digit.

## Try the same document in your browser

Our [interactive JSON Pointer exercise](https://shrotam.com/en/json-viewer?utm_source=github&utm_medium=referral&utm_campaign=pointer_lab&utm_content=pointer#pointer-example) loads the public sample above and checks `/a~1b/~0tag`. The result should be `true`. Edit the path and press Enter. Your own input stays in the tab.

- [Follow two nested keys](https://shrotam.com/en/json-viewer?utm_source=github&utm_medium=referral&utm_campaign=pointer_lab&utm_content=nested#nested-example) with `/a/b`, then change the path to `/a.b`. Which result contains the word “literal”?
- [Try an invalid array index](https://shrotam.com/en/json-viewer?utm_source=github&utm_medium=referral&utm_campaign=pointer_lab&utm_content=array#array-example) with `/orders/01`. Remove the leading zero, then try `/01` at the root. The root is an object, where the key is a string.

## Predict the result before you run it

| Pointer string | Result | Why |
| --- | --- | --- |
| `""` (empty string) | Entire document | No steps |
| `"/"` | `"empty key"` | One step, with an empty key |
| `"/a.b"` | `"literal dot"` | A dot has no special meaning |
| `"/a/b"` | `"nested b"` | Two keys |
| `"/a~1b/~0tag"` | `true` | Literal slash, then literal tilde |
| `"/~01"` | `"tilde and digit"` | Decode ~1 before ~0 to avoid decoding twice |
| `"/01"` | `"object key"` | A string key on the root object |
| `"/orders/01"` | Error | Array indexes cannot have leading zeros |

**Try a round trip.** In the viewer, search for `tag`, select the result and copy its path. Pass that path to `node examples.cjs` in single quotes. You should get `true`.

The exercise implements the plain string form of [RFC 6901](https://www.rfc-editor.org/rfc/rfc6901). It assumes unique object keys and data produced by parsing JSON. URI fragments such as `#/orders/1` and JSONPath expressions use different syntax.

## 中文练习

[观看 42 秒英文演示](https://youtu.be/4l6_RKrOb8Y)。视频使用查看器内置的订单样例。下面的本地练习还包含空键和带点的键名。

同一份 JSON 里同时有键名 `a/b`、键名 `a.b`，还有对象 `a` 下的字段 `b`。怎样准确告诉同事，你说的是哪一个？

[在我们开发的查看器里直接练习](https://shrotam.com/pages/json-viewer?utm_source=github&utm_medium=referral&utm_campaign=pointer_lab&utm_content=pointer#pointer-example)。打开后会载入本仓库的公开样例，显示 `/a~1b/~0tag` 的结果 `true`。修改路径后按回车即可验证，输入的数据只在浏览器中处理。

- [比较两层嵌套的键名](https://shrotam.com/pages/json-viewer?utm_source=github&utm_medium=referral&utm_campaign=pointer_lab&utm_content=nested#nested-example)，把 `/a/b` 改成 `/a.b`，观察结果。
- [修正数组下标](https://shrotam.com/pages/json-viewer?utm_source=github&utm_medium=referral&utm_campaign=pointer_lab&utm_content=array#array-example)，把 `/orders/01` 改成 `/orders/1`。再试 `/01`，看看为什么对象上的同名属性能取到值。

也可以离线练习。下载本目录的 `sample.json` 和 `examples.cjs`，放在一起，用 Node.js 18 或更高版本执行 `node examples.cjs`。脚本会验证 10 个取值和 9 个应当报错的路径，无需安装依赖。

1. 在查看器中搜索 `tag`，点选字段，复制路径。
2. 运行 `node examples.cjs '/a~1b/~0tag'`，最后一行应为 `true`。路径中的 `~1` 表示键名内的斜杠，`~0` 表示波浪号。
3. 再试 `/a/b` 和 `/a.b`，分别得到 `"nested b"` 和 `"literal dot"`。点号在 JSON Pointer 里就是普通字符。
4. 最后比较 `/01` 和 `/orders/01`。前者能取到对象属性，后者会报错。数组下标从零开始，多位下标不能用零开头。

样例用字符串存储长订单号和金额，避免 JavaScript 读取时舍入或丢失末尾的零。练习只处理键名唯一的 JSON，以及普通字符串形式的 JSON Pointer。
