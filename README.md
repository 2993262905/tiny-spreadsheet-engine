# tiny-spreadsheet-engine

Faithful evaluator for make.fun's tiny spreadsheet (SPEC.md): tokenizer, Pratt
parser, full formula subset, Excel coercions, error codes and date serials.
Circular references are caught while evaluating: a re-entered cell reads as
#CIRC!, which spreads exactly where an error would.

Run: `node main.ts` reads /input/&lt;id&gt;/workbook.txt and writes
/output/&lt;id&gt;/values.txt (or MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR).
Practice set: 1,000,000/1,000,000.
