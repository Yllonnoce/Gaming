import type { Rules } from "@/lib/rules";

export const rules: Rules = {
  "objective": "Name the trump suit, then take at least three of the hand's five tricks with your partner. Call trump and fall short and the other side scores instead. First partnership to 10 points wins.",
  "players": "4, in two partnerships sitting opposite each other.",
  "equipment": "A 24-card deck: the 9, 10, J, Q, K and A of each suit. Strip everything from the two to the eight out of a standard deck.",
  "terms": [
    {
      "term": "Trump",
      "meaning": "the suit chosen for this hand. Any trump beats any card of another suit."
    },
    {
      "term": "Right bower",
      "meaning": "the jack of trump. The highest card in the hand."
    },
    {
      "term": "Left bower",
      "meaning": "the other jack of the same colour as trump. The second-highest card, and for this hand it belongs to the trump suit, not the suit printed on it."
    },
    {
      "term": "Upcard",
      "meaning": "the card turned face up after the deal, offering its suit as trump."
    },
    {
      "term": "Kitty",
      "meaning": "the four cards left over after the deal. The top one is the upcard; the other three are never seen."
    },
    {
      "term": "Makers",
      "meaning": "the partnership that chose trump. The other side are the defenders."
    },
    {
      "term": "Euchred",
      "meaning": "what happens to makers who take fewer than three tricks. The defenders score."
    },
    {
      "term": "March",
      "meaning": "taking all five tricks."
    },
    {
      "term": "Going alone",
      "meaning": "playing the hand without your partner, for a bigger reward. Also called a loner."
    }
  ],
  "sections": [
    {
      "heading": "The card ranking",
      "blocks": [
        {
          "kind": "text",
          "text": "Learn this first, because it is the whole trick of the game. In the trump suit the two jacks jump to the top."
        },
        {
          "kind": "table",
          "table": {
            "caption": "High to low",
            "columns": [
              "Suit",
              "Order"
            ],
            "rows": [
              [
                "Trump",
                "Right bower, left bower, A, K, Q, 10, 9"
              ],
              [
                "Any other suit",
                "A, K, Q, J, 10, 9"
              ]
            ]
          }
        },
        {
          "kind": "text",
          "text": "If hearts are trump, the jack of hearts is the right bower and the jack of diamonds is the left bower. That jack of diamonds is a heart for the whole hand: it follows hearts, it is led as a heart, and diamonds are left with only five cards."
        },
        {
          "kind": "text",
          "text": "So trump has seven cards, the suit of the same colour has five, and the other two suits have six each."
        }
      ]
    },
    {
      "heading": "The deal",
      "blocks": [
        {
          "kind": "text",
          "text": "Deal five cards to each player in two passes round the table, in packets of two and three: the usual pattern is 3-2-3-2, then 2-3-2-3."
        },
        {
          "kind": "text",
          "text": "Put the remaining four cards face down in the middle and turn the top one face up. Deal passes to the left after every hand."
        }
      ]
    },
    {
      "heading": "Choosing trump",
      "blocks": [
        {
          "kind": "text",
          "text": "Trump is settled in up to two rounds, each starting with the player to the dealer's left and going clockwise."
        },
        {
          "kind": "steps",
          "items": [
            "First round. Each player in turn either passes or orders it up, accepting the upcard's suit as trump. The dealer accepts by picking it up.",
            "If anyone orders it up, the dealer takes the upcard into their hand and discards one card face down. This happens whoever gave the order, so ordering up an opponent's deal hands them a trump.",
            "Second round, only if all four passed. Turn the upcard face down. Each player in turn may name any other suit as trump, or pass. The suit just turned down cannot be named.",
            "If all four pass again, throw the hand in. The next dealer deals."
          ]
        },
        {
          "kind": "text",
          "text": "Whoever orders up or names the suit, and their partner, are the makers for this hand. Choosing ends the moment someone commits."
        }
      ]
    },
    {
      "heading": "Going alone",
      "blocks": [
        {
          "kind": "text",
          "text": "The player who chooses trump may announce, as they choose it, that they are going alone. Their partner puts their cards face down and sits the hand out."
        },
        {
          "kind": "text",
          "text": "Three players play the hand. The loner still needs three tricks to score, but taking all five is worth four points instead of two."
        }
      ]
    },
    {
      "heading": "Playing the tricks",
      "blocks": [
        {
          "kind": "steps",
          "items": [
            "The player to the dealer's left leads the first trick. If that player is sitting out, the lead passes to the next player clockwise.",
            "Each player in turn plays one card clockwise.",
            "You must follow the suit led if you hold it. Remember the left bower is a trump, not a card of its printed suit.",
            "If you cannot follow, you may play anything, including a trump.",
            "The highest trump played wins the trick. If no trump was played, the highest card of the suit led wins.",
            "The winner of the trick leads the next one."
          ]
        },
        {
          "kind": "text",
          "text": "Failing to follow suit when you could have is a renege. If it is caught, the other side scores two points for the hand."
        }
      ]
    },
    {
      "heading": "Scoring the hand",
      "blocks": [
        {
          "kind": "text",
          "text": "Only one side scores each hand, and what they score depends on who chose trump."
        },
        {
          "kind": "table",
          "table": {
            "columns": [
              "Result",
              "Who scores",
              "Points"
            ],
            "rows": [
              [
                "Makers take 3 or 4 tricks",
                "Makers",
                "1"
              ],
              [
                "Makers take all 5, a march",
                "Makers",
                "2"
              ],
              [
                "Loner takes 3 or 4 tricks",
                "Makers",
                "1"
              ],
              [
                "Loner takes all 5",
                "Makers",
                "4"
              ],
              [
                "Makers take 2 or fewer, euchred",
                "Defenders",
                "2"
              ]
            ]
          }
        },
        {
          "kind": "text",
          "text": "Defenders score nothing for the tricks they take unless they euchre the makers, so there is no reward for choosing trump timidly and no penalty for defending badly."
        }
      ]
    },
    {
      "heading": "Ending the game",
      "blocks": [
        {
          "kind": "text",
          "text": "Play hands until a partnership reaches 10 points. The game ends at once; the score cannot be overtaken later in the same hand because only one side scores."
        },
        {
          "kind": "text",
          "text": "Tables traditionally keep score with two spare fives per side, sliding one over the other to uncover a pip for each point."
        }
      ]
    },
    {
      "heading": "Common variations",
      "blocks": [
        {
          "kind": "list",
          "items": [
            "Stick the dealer. If everyone passes in the second round, the dealer must name a suit; there are no thrown-in hands.",
            "Shorter or longer games. Playing to 5, 7 or 11 is common.",
            "Defending alone. A defender may also go alone; euchring the makers that way scores 4.",
            "Partner's deal. Some tables say that if you order up your own partner, you must go alone.",
            "The joker. Add one joker as the highest trump, above the right bower. It is often called the Benny.",
            "Farmer's hand. A player dealt only nines and tens may swap three of them for the three unseen kitty cards.",
            "Thirty-two cards. Adding the sevens and eights gives a longer, less predictable hand.",
            "Cutthroat. Three players, each for themselves; whoever chooses trump plays alone against the other two."
          ]
        }
      ]
    }
  ],
  "appNotes": [
    "Name both players in each partnership at setup. Scores are kept per partnership, never per player.",
    "After each hand, tap which partnership chose trump, how many tricks they took, and whether it was a loner. The app works out who scores and how much from the table above.",
    "This scorekeeper implements the four-player partnership game. Only the side that chose trump can go alone, and a caught renege is not scored for you.",
    "The target is 10 by default and editable at setup, so 5, 7 and 11-point games need no other change."
  ]
};
