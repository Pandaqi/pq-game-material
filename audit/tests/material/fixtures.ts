export const DECK = `# Kitchen Rush
theme => neutral
page.size => a4 | letter
players => 2..4
minutes => 20

## setting: double-deck
label => Two of every card
is => yesno
default => no

## cards: actions
| name | value | text | amount |
|---|---|---|---|
| Swap | 2 | Trade hands with a neighbour. | 3 |
| Burn | 5 | Every other player loses their most expensive card. | 1 |

## cards: ingredients
| name | value |
|---|---|
| Salt | 1 |
`;

export const NIGHT = `# Night

## colors
paper => #101820
surface => #1b2a38
ink => #f4efe2
accent => #ffcc33
accent-ink => #101820
line => #ffcc33

## fonts
heading => Georgia
body => Verdana

## look
panel => sticker
`;

export const BROKEN = `# Broken
page.size => a9

## cards: actions
| name | amount |
|---|---|
| Swap | many |
`;
