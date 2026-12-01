import {h, VElement} from '../../lib/dvdi';
import {NotesPost} from '../NotesPost';

function notesOpening_2026_11_30(): VElement[] {
    return [
        h('p', {},
            'Menai continues to get faster and more capable!'
        )
    ];
}

function notesArticle_2026_11_30(): VElement[] {
    return [
        h('section', {},
            h('h2', {}, 'Changing the nature of complex number support'),
            h('p', {},
                h('code', {}, 'complex'),
                ' numbers have been a part of Menai since the start.  I\'m an Electrical Engineer, ',
                'so I sort-of know they\'re essential.  With that said, however, it\'s been bugging me for ',
                'a while that they have held a special place in the VM as they added quite a lot of ',
                'complexity and there wasn\'t a full set of operations available.'
            ),
            h('p', {},
                'With the introduction of ',
                h('code', {}, 'struct'),
                ' several months ago, it seemed like these could be handled better in stdlib.  Yes, ',
                'the VM versions would be a little faster, but there are exactly zero uses of ',
                h('code', {}, 'complex'),
                ' to this point so they really didn\'t justify their existence.'
            )
        ),
        h('section', {},
            h('h2', {}, 'JPEG encode/decode'),
            h('p', {},
                'Added JPEG encode and decode libraries to give a more comprehensive set of image codecs.  ',
                'There are still a few image codecs to add, but the set is getting more comprehensive.'
            ),
            h('p', {},
                'What was most interesting about these was to set DeepSeek off optimizing the ',
                'implementations.  The initial versions were quite elegant, but the new versions are ',
                'more than 2x faster.'
            )
        ),
        h('section', {},
            h('h2', {}, 'Compiler tweaks'),
            h('p', {},
                'It was apparent that we could improve the inlining support associated with higher-order ',
                'prelude functions, which in turn generated code that showed a missed loop optimization.'
            )
        ),
        h('section', {},
            h('h2', {}, h('code', {}, 'bytes'), ' opcode'),
            h('p', {},
                'The ',
                h('code', {}, 'bytes'),
                ' opcodes used to use ',
                h('code', {}, 'read'),
                ' and ',
                h('code', {}, 'write'),
                ' as operation names, but we\'re a pure functional language and these sort of don\'t ',
                'make sense.  Renamed the operations to ',
                h('code', {}, 'nth'),
                ' and ',
                h('code', {}, 'with'),
                ', in keeping with all other container objects.'
            )
        ),
        h('section', {},
            h('h2', {}, 'Menai v0.13'),
            h('p', {}, 'Breaking changes:'),
            h('ul', {},
                h('li', {},
                    'Complex numbers are no longer a language type.  There is no complex value, no ',
                    'dedicated arithmetic and no ',
                    h('code', {}, '3+4j'),
                    ' literal \u2014 a trailing ',
                    h('code', {}, 'j'),
                    ' now raises a compile-time error that points at the standard library as the place ',
                    'to construct one.  The numeric types are ',
                    h('code', {}, 'integer'),
                    ' and ',
                    h('code', {}, 'float'),
                    ': ',
                    h('code', {}, 'number->string'),
                    ' and ',
                    h('code', {}, 'string->number'),
                    ' handle those two only, and ',
                    h('code', {}, 'string->number'),
                    ' returns ',
                    h('code', {}, '#none'),
                    ' for ',
                    h('code', {}, '"1+2j"'),
                    '.  See ADR-0074.'
                )
            ),
            h('p', {}, 'New features:'),
            h('ul', {},
                h('li', {},
                    h('code', {}, 'jpeg-encode'),
                    ' writes a pixel dict as a baseline sequential JPEG file, so'
                ),
                h('li', {},
                    h('code', {}, 'jpeg-decode'),
                    ' decodes baseline sequential JPEG files to the pixel-dict shape the other image ',
                    'codecs use.  ',
                    h('code', {}, 'jpeg-decode'),
                    ' and ',
                    h('code', {}, 'jpeg-encode'),
                    ' form a codec pair.  JPEG is lossy, so the round-trip suite asserts a tolerance ',
                    'rather than equality.'
                ),
                h('li', {},
                    h('code', {}, 'bmp-decode'),
                    ' walks each row by byte offset and takes the bit depth out of the pixel loop; ',
                    '20% faster, 28% fewer instructions.'
                ),
                h('li', {},
                    'Reintroduce some Python reference examples in the benchmark suite.'
                ),
                h('li', {},
                    'A callback passed to a higher-order prelude function is inlined into that function\'s ',
                    'loop, whether it is written as a literal argument or bound first.  A loop parameter ',
                    'the loop cannot rebind now resolves to the lambda it was seeded with, so ',
                    h('code', {}, '(fold-list integer+ 0 lst)'),
                    ' and ',
                    h('code', {}, '(map-list (lambda (x) ...) lst)'),
                    ' no longer pay an indirect call, a frame and an argument move per element.'
                ),
                h('li', {},
                    'An accessor applied to a container literal folds, so a call to a variadic prelude ',
                    'function no longer allocates its rest list and its dispatch collapses to the arm ',
                    'the call\'s arity selects.  ',
                    h('code', {}, '(list-length (list a b))'),
                    ' folds too, which is the shape every hand-rolled variadic builtin emits.'
                ),
                h('li', {},
                    'The loop parameter and closure that inlining makes dead are dropped, so inlining a ',
                    'callback no longer leaves an uncalled function in the module.'
                ),
                h('li', {},
                    'Added an ',
                    h('code', {}, '--annotate'),
                    ' command line argument to ',
                    h('code', {}, 'menai-test'),
                    '.'
                ),
                h('li', {},
                    'Renamed the ',
                    h('code', {}, 'bytes'),
                    ' element-access operations to the ',
                    h('code', {}, '-nth'),
                    '/',
                    h('code', {}, '-with'),
                    ' verbs, so ',
                    h('code', {}, 'bytes'),
                    ' matches every other type.  ',
                    h('code', {}, 'bytes-read-{width}-{endian}'),
                    ' reads a field and becomes ',
                    h('code', {}, 'bytes-nth-{width}-{endian}'),
                    '.  ',
                    h('code', {}, 'bytes-write-{width}-{endian}'),
                    ' replaces a field and becomes ',
                    h('code', {}, 'bytes-with-{width}-{endian}'),
                    '.  ',
                    h('code', {}, 'bytes-read-u8'),
                    ' is removed, since ',
                    h('code', {}, 'bytes-nth'),
                    ' already reads a single byte.'
                ),
                h('li', {},
                    'Added ',
                    h('code', {}, 'string-with'),
                    ' and ',
                    h('code', {}, 'list-with'),
                    ', so that every container with a positional element read has a matching element ',
                    'update: ',
                    h('code', {}, '(string-with s i ch)'),
                    ' replaces the codepoint at an index and ',
                    h('code', {}, '(list-with lst i x)'),
                    ' replaces the element.'
                ),
                h('li', {},
                    h('code', {}, 'complex'),
                    ' is a standard library module: complex arithmetic over a struct of two floats, with ',
                    'the ',
                    h('code', {}, '"3+4j"'),
                    ' text form in ',
                    h('code', {}, 'to-string'),
                    ' and ',
                    h('code', {}, 'from-string'),
                    '.  It replaces the language type removed above, so a caller imports the capability ',
                    'and constructs values by calling the type; see ADR-0074.'
                )
            ),
            h('p', {}, 'Internal structure changes:'),
            h('ul', {},
                h('li', {},
                    'Added ',
                    h('code', {}, 'jpeg-decode'),
                    ' and ',
                    h('code', {}, 'jpeg-encode'),
                    ' benchmark suites.'
                ),
                h('li', {},
                    'The 58 opcodes taking an index, offset or slice bound reject a bignum outright ',
                    'instead of decoding it first; a bignum operand now reports a range error.'
                ),
                h('li', {},
                    'Benchmark suite names are hyphenated throughout.  Eight suites used an underscore, ',
                    'so ',
                    h('code', {}, 'menai-benchmark --suite sort-list'),
                    ' now selects what was ',
                    h('code', {}, '--suite sort_list'),
                    '.'
                )
            ),
            h('p', {}, 'Bug fixes:'),
            h('ul', {},
                h('li', {},
                    'A call whose function position was a loop parameter could be inlined as an outer ',
                    'binding of the same name, ignoring the value the parameter held, so a loop that ',
                    'rebound its function argument computed the wrong answer.'
                ),
                h('li', {},
                    'A nested loop whose initial value is the enclosing loop\'s parameter \u2014 the shape ',
                    'inlining an inner loop into an outer loop\'s body leaves behind \u2014 could lose the ',
                    'definition of the enclosing loop\'s variable, so modules that inlined such a ',
                    'function failed bytecode validation instead of running.'
                ),
                h('li', {},
                    h('code', {}, 'menai-format'),
                    ' dropped a binding\'s value and its closing parenthesis when a comment sat between ',
                    'the binding\'s name and its value.'
                ),
                h('li', {},
                    'A program whose code object tree could not be converted to native code objects, ',
                    'because a host-supplied value was of a type the bridge cannot convert, crashed the ',
                    'interpreter instead of raising the conversion error.'
                ),
                h('li', {},
                    'A float constant\'s identity was its value, so ',
                    h('code', {}, '0.0'),
                    ' and ',
                    h('code', {}, '-0.0'),
                    ' shared one constant pool entry and one literal silently took the other\'s sign.  ',
                    'Floats are now keyed by bit pattern in the constant pool, in VCode constant ',
                    'coalescing, and in CSE, so a signed zero keeps its sign whatever else the program ',
                    'contains.'
                )
            )
        )
    ];
}

export const notesPost_2026_11_30 = new NotesPost(
    '2026-11-30: Menai v0.13',
    '2026-11-30',
    '/notes/2026-11-30',
    '2026-11-30: Menai v0.13 - complex numbers move to the standard library, new JPEG encode and ' +
    'decode codecs, faster bmp-decode, higher-order prelude callbacks inlined into their loops, ' +
    'bytes operations renamed to the -nth/-with verbs, and string-with/list-with added.',
    null,
    null,
    notesOpening_2026_11_30,
    notesArticle_2026_11_30,
    null
);
