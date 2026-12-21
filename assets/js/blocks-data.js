/* blocks-data.js — Infinity Block catalog (481 blocks, 32 categories).
   Catalog source: community catalog at https://swrd.io/guides/infinity-blocks/
   transcribed 2026-12-22. Prices: community spreadsheet
   "Infinity Block price chart by DjX and Patchika" (priceSource below),
   transcribed 2026-12-22; tier legend AAA=7s ... C=<=32 dragon eggs.
   Blocks without a spreadsheet row fall back to its generic rules
   (slabs/stairs 20-32 dragon eggs, walls 25-32) in genericPrice;
   the rest have no price. No price is invented.
   APPEND-ONLY: never reorder or insert in the middle of a category —
   add new blocks at the end of their category (or a new category at
   the end) so any future index-based references stay valid. */
window.__BLOCKS__ = {
  "source": "https://swrd.io/guides/infinity-blocks/",
  "updated": "2026-12-22",
  "priceSource": "https://docs.google.com/spreadsheets/d/1oQQdgtUN_ew87snt1bE3UBAmUBDESP96eShynjfpbj8/edit?pli=1&gid=0#gid=0",
  "priceSourceName": "Infinity Block price chart by DjX and Patchika",
  "priceUpdated": "2026-12-22",
  "tierLegend": [
    {
      "tier": "AAA",
      "value": "7s"
    },
    {
      "tier": "AA",
      "value": "6s"
    },
    {
      "tier": "A",
      "value": "5s"
    },
    {
      "tier": "BBB",
      "value": "4s"
    },
    {
      "tier": "BB",
      "value": "3s"
    },
    {
      "tier": "B",
      "value": "2s"
    },
    {
      "tier": "CC",
      "value": "1s–1.5s"
    },
    {
      "tier": "C",
      "value": "≤32 dragon eggs"
    }
  ],
  "genericPrices": {
    "slabsStairs": "20–32 dragon eggs",
    "walls": "25–32 dragon eggs"
  },
  "categories": [
    {
      "name": "Wood",
      "blocks": [
        {
          "name": "Oak Leaves",
          "tier": "CC"
        },
        {
          "name": "Oak Log",
          "tier": "B"
        },
        {
          "name": "Oak Wood",
          "tier": "CC"
        },
        {
          "name": "Stripped Oak Log",
          "tier": "CC"
        },
        {
          "name": "Stripped Oak Wood",
          "tier": "CC"
        },
        {
          "name": "Oak Planks",
          "tier": "CC"
        },
        {
          "name": "Oak Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Oak Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Oak Fence"
        },
        {
          "name": "Acacia Leaves",
          "tier": "CC"
        },
        {
          "name": "Acacia Log",
          "tier": "B"
        },
        {
          "name": "Acacia Wood",
          "tier": "CC"
        },
        {
          "name": "Stripped Acacia Log",
          "tier": "CC"
        },
        {
          "name": "Stripped Acacia Wood",
          "tier": "CC"
        },
        {
          "name": "Acacia Planks",
          "tier": "CC"
        },
        {
          "name": "Acacia Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Acacia Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Acacia Fence"
        },
        {
          "name": "Birch Leaves",
          "tier": "CC"
        },
        {
          "name": "Birch Log",
          "tier": "B"
        },
        {
          "name": "Birch Wood",
          "tier": "B"
        },
        {
          "name": "Stripped Birch Log",
          "tier": "CC"
        },
        {
          "name": "Stripped Birch Wood",
          "tier": "CC"
        },
        {
          "name": "Birch Planks",
          "tier": "CC"
        },
        {
          "name": "Birch Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Birch Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Birch Fence"
        },
        {
          "name": "Dark Oak Leaves",
          "tier": "CC"
        },
        {
          "name": "Dark Oak Log",
          "tier": "B"
        },
        {
          "name": "Dark Oak Wood",
          "tier": "CC"
        },
        {
          "name": "Stripped Dark Oak Log",
          "tier": "CC"
        },
        {
          "name": "Stripped Dark Oak Wood",
          "tier": "CC"
        },
        {
          "name": "Dark Oak Planks",
          "tier": "CC"
        },
        {
          "name": "Dark Oak Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Dark Oak Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Dark Oak Fence"
        },
        {
          "name": "Jungle Leaves",
          "tier": "CC"
        },
        {
          "name": "Jungle Log",
          "tier": "B"
        },
        {
          "name": "Jungle Wood",
          "tier": "CC"
        },
        {
          "name": "Stripped Jungle Log",
          "tier": "CC"
        },
        {
          "name": "Stripped Jungle Wood",
          "tier": "CC"
        },
        {
          "name": "Jungle Planks",
          "tier": "CC"
        },
        {
          "name": "Jungle Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Jungle Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Jungle Fence"
        },
        {
          "name": "Mangrove Leaves",
          "tier": "CC"
        },
        {
          "name": "Mangrove Log",
          "tier": "B"
        },
        {
          "name": "Mangrove Wood",
          "tier": "CC"
        },
        {
          "name": "Stripped Mangrove Log",
          "tier": "CC"
        },
        {
          "name": "Stripped Mangrove Wood",
          "tier": "CC"
        },
        {
          "name": "Mangrove Planks",
          "tier": "CC"
        },
        {
          "name": "Mangrove Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Mangrove Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Mangrove Fence"
        },
        {
          "name": "Spruce Leaves",
          "tier": "CC"
        },
        {
          "name": "Spruce Log",
          "tier": "B"
        },
        {
          "name": "Spruce Wood",
          "tier": "CC"
        },
        {
          "name": "Stripped Spruce Log",
          "tier": "CC"
        },
        {
          "name": "Stripped Spruce Wood",
          "tier": "CC"
        },
        {
          "name": "Spruce Planks",
          "tier": "CC"
        },
        {
          "name": "Spruce Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Spruce Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Spruce Fence"
        },
        {
          "name": "Cherry Leaves",
          "tier": "CC"
        },
        {
          "name": "Cherry Log",
          "tier": "B"
        },
        {
          "name": "Cherry Wood",
          "tier": "CC"
        },
        {
          "name": "Stripped Cherry Log",
          "tier": "CC"
        },
        {
          "name": "Stripped Cherry Wood",
          "tier": "CC"
        },
        {
          "name": "Cherry Planks",
          "tier": "CC"
        },
        {
          "name": "Cherry Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Cherry Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Cherry Fence"
        },
        {
          "name": "Warped Wart Block",
          "tier": "C"
        },
        {
          "name": "Warped Stem",
          "tier": "CC"
        },
        {
          "name": "Warped Hyphae",
          "tier": "CC"
        },
        {
          "name": "Stripped Warped Stem",
          "tier": "CC"
        },
        {
          "name": "Stripped Warped Hyphae",
          "tier": "CC"
        },
        {
          "name": "Warped Planks",
          "tier": "CC"
        },
        {
          "name": "Warped Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Warped Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Warped Fence"
        },
        {
          "name": "Nether Wart Block",
          "tier": "C"
        },
        {
          "name": "Crimson Stem",
          "tier": "CC"
        },
        {
          "name": "Crimson Hyphae",
          "tier": "CC"
        },
        {
          "name": "Stripped Crimson Stem",
          "tier": "CC"
        },
        {
          "name": "Stripped Crimson Hyphae",
          "tier": "CC"
        },
        {
          "name": "Crimson Planks",
          "tier": "CC"
        },
        {
          "name": "Crimson Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Crimson Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Crimson Fence"
        }
      ]
    },
    {
      "name": "Terracotta",
      "blocks": [
        {
          "name": "Terracotta"
        },
        {
          "name": "White Terracotta",
          "tier": "BB"
        },
        {
          "name": "Light Gray Terracotta",
          "tier": "B"
        },
        {
          "name": "Gray Terracotta",
          "tier": "B"
        },
        {
          "name": "Black Terracotta",
          "tier": "BB"
        },
        {
          "name": "Brown Terracotta",
          "tier": "B"
        },
        {
          "name": "Red Terracotta",
          "tier": "B"
        },
        {
          "name": "Orange Terracotta",
          "tier": "B"
        },
        {
          "name": "Yellow Terracotta",
          "tier": "B"
        },
        {
          "name": "Lime Terracotta",
          "tier": "B"
        },
        {
          "name": "Green Terracotta",
          "tier": "B"
        },
        {
          "name": "Cyan Terracotta",
          "tier": "B"
        },
        {
          "name": "Light Blue Terracotta",
          "tier": "B"
        },
        {
          "name": "Blue Terracotta",
          "tier": "B"
        },
        {
          "name": "Purple Terracotta",
          "tier": "B"
        },
        {
          "name": "Magenta Terracotta",
          "tier": "B"
        },
        {
          "name": "Pink Terracotta",
          "tier": "B"
        }
      ]
    },
    {
      "name": "Glazed Terracotta",
      "blocks": [
        {
          "name": "White Glazed Terracotta",
          "tier": "B"
        },
        {
          "name": "Light Gray Glazed Terracotta",
          "tier": "B"
        },
        {
          "name": "Gray Glazed Terracotta",
          "tier": "B"
        },
        {
          "name": "Black Glazed Terracotta",
          "tier": "B"
        },
        {
          "name": "Brown Glazed Terracotta",
          "tier": "B"
        },
        {
          "name": "Red Glazed Terracotta",
          "tier": "B"
        },
        {
          "name": "Orange Glazed Terracotta",
          "tier": "B"
        },
        {
          "name": "Yellow Glazed Terracotta",
          "tier": "B"
        },
        {
          "name": "Lime Glazed Terracotta",
          "tier": "B"
        },
        {
          "name": "Green Glazed Terracotta",
          "tier": "B"
        },
        {
          "name": "Cyan Glazed Terracotta",
          "tier": "B"
        },
        {
          "name": "Light Blue Glazed Terracotta",
          "tier": "B"
        },
        {
          "name": "Blue Glazed Terracotta",
          "tier": "B"
        },
        {
          "name": "Purple Glazed Terracotta",
          "tier": "B"
        },
        {
          "name": "Magenta Glazed Terracotta",
          "tier": "B"
        },
        {
          "name": "Pink Glazed Terracotta",
          "tier": "B"
        }
      ]
    },
    {
      "name": "Glass",
      "blocks": [
        {
          "name": "Glass",
          "tier": "BB"
        },
        {
          "name": "White Stained Glass",
          "tier": "CC"
        },
        {
          "name": "Light Gray Stained Glass",
          "tier": "CC"
        },
        {
          "name": "Gray Stained Glass",
          "tier": "CC"
        },
        {
          "name": "Black Stained Glass",
          "tier": "B"
        },
        {
          "name": "Brown Stained Glass",
          "tier": "CC"
        },
        {
          "name": "Red Stained Glass",
          "tier": "CC"
        },
        {
          "name": "Orange Stained Glass",
          "tier": "CC"
        },
        {
          "name": "Yellow Stained Glass",
          "tier": "CC"
        },
        {
          "name": "Lime Stained Glass",
          "tier": "CC"
        },
        {
          "name": "Green Stained Glass",
          "tier": "CC"
        },
        {
          "name": "Cyan Stained Glass",
          "tier": "CC"
        },
        {
          "name": "Light Blue Stained Glass",
          "tier": "CC"
        },
        {
          "name": "Blue Stained Glass",
          "tier": "CC"
        },
        {
          "name": "Purple Stained Glass",
          "tier": "CC"
        },
        {
          "name": "Magenta Stained Glass",
          "tier": "CC"
        },
        {
          "name": "Pink Stained Glass",
          "tier": "CC"
        },
        {
          "name": "Tinted Glass",
          "tier": "B"
        }
      ]
    },
    {
      "name": "Glass Panes",
      "blocks": [
        {
          "name": "Glass Pane",
          "tier": "CC"
        },
        {
          "name": "White Stained Glass Pane",
          "tier": "C"
        },
        {
          "name": "Light Gray Stained Glass Pane",
          "tier": "C"
        },
        {
          "name": "Gray Stained Glass Pane",
          "tier": "C"
        },
        {
          "name": "Black Stained Glass Pane",
          "tier": "CC"
        },
        {
          "name": "Brown Stained Glass Pane",
          "tier": "C"
        },
        {
          "name": "Red Stained Glass Pane",
          "tier": "C"
        },
        {
          "name": "Orange Stained Glass Pane",
          "tier": "C"
        },
        {
          "name": "Yellow Stained Glass Pane",
          "tier": "C"
        },
        {
          "name": "Lime Stained Glass Pane",
          "tier": "C"
        },
        {
          "name": "Green Stained Glass Pane",
          "tier": "C"
        },
        {
          "name": "Cyan Stained Glass Pane",
          "tier": "C"
        },
        {
          "name": "Light Blue Stained Glass Pane",
          "tier": "C"
        },
        {
          "name": "Blue Stained Glass Pane",
          "tier": "C"
        },
        {
          "name": "Purple Stained Glass Pane",
          "tier": "C"
        },
        {
          "name": "Magenta Stained Glass Pane",
          "tier": "C"
        },
        {
          "name": "Pink Stained Glass Pane",
          "tier": "C"
        }
      ]
    },
    {
      "name": "Concrete",
      "blocks": [
        {
          "name": "White Concrete",
          "tier": "BB"
        },
        {
          "name": "Light Gray Concrete",
          "tier": "B"
        },
        {
          "name": "Gray Concrete",
          "tier": "B"
        },
        {
          "name": "Black Concrete",
          "tier": "BB"
        },
        {
          "name": "Brown Concrete",
          "tier": "B"
        },
        {
          "name": "Red Concrete",
          "tier": "BB"
        },
        {
          "name": "Orange Concrete",
          "tier": "B"
        },
        {
          "name": "Yellow Concrete",
          "tier": "B"
        },
        {
          "name": "Lime Concrete",
          "tier": "B"
        },
        {
          "name": "Green Concrete",
          "tier": "B"
        },
        {
          "name": "Cyan Concrete",
          "tier": "B"
        },
        {
          "name": "Light Blue Concrete",
          "tier": "B"
        },
        {
          "name": "Blue Concrete",
          "tier": "B"
        },
        {
          "name": "Purple Concrete",
          "tier": "B"
        },
        {
          "name": "Magenta Concrete",
          "tier": "B"
        },
        {
          "name": "Pink Concrete",
          "tier": "B"
        }
      ]
    },
    {
      "name": "Concrete Powder",
      "blocks": [
        {
          "name": "White Concrete Powder",
          "tier": "CC"
        },
        {
          "name": "Light Gray Concrete Powder",
          "tier": "CC"
        },
        {
          "name": "Gray Concrete Powder",
          "tier": "CC"
        },
        {
          "name": "Black Concrete Powder",
          "tier": "CC"
        },
        {
          "name": "Brown Concrete Powder",
          "tier": "CC"
        },
        {
          "name": "Red Concrete Powder",
          "tier": "CC"
        },
        {
          "name": "Orange Concrete Powder",
          "tier": "CC"
        },
        {
          "name": "Yellow Concrete Powder",
          "tier": "CC"
        },
        {
          "name": "Lime Concrete Powder",
          "tier": "CC"
        },
        {
          "name": "Green Concrete Powder",
          "tier": "CC"
        },
        {
          "name": "Cyan Concrete Powder",
          "tier": "CC"
        },
        {
          "name": "Light Blue Concrete Powder",
          "tier": "CC"
        },
        {
          "name": "Blue Concrete Powder",
          "tier": "CC"
        },
        {
          "name": "Purple Concrete Powder",
          "tier": "CC"
        },
        {
          "name": "Magenta Concrete Powder",
          "tier": "CC"
        },
        {
          "name": "Pink Concrete Powder",
          "tier": "CC"
        }
      ]
    },
    {
      "name": "Wool",
      "blocks": [
        {
          "name": "White Wool",
          "tier": "BB"
        },
        {
          "name": "Light Gray Wool",
          "tier": "B"
        },
        {
          "name": "Gray Wool",
          "tier": "B"
        },
        {
          "name": "Black Wool",
          "tier": "BB"
        },
        {
          "name": "Brown Wool",
          "tier": "B"
        },
        {
          "name": "Red Wool",
          "tier": "BB"
        },
        {
          "name": "Orange Wool",
          "tier": "B"
        },
        {
          "name": "Yellow Wool",
          "tier": "B"
        },
        {
          "name": "Lime Wool",
          "tier": "B"
        },
        {
          "name": "Green Wool",
          "tier": "B"
        },
        {
          "name": "Cyan Wool",
          "tier": "B"
        },
        {
          "name": "Light Blue Wool",
          "tier": "B"
        },
        {
          "name": "Blue Wool",
          "tier": "B"
        },
        {
          "name": "Purple Wool",
          "tier": "B"
        },
        {
          "name": "Magenta Wool",
          "tier": "B"
        },
        {
          "name": "Pink Wool",
          "tier": "B"
        }
      ]
    },
    {
      "name": "Stone & Stone Brick",
      "blocks": [
        {
          "name": "Stone",
          "tier": "B"
        },
        {
          "name": "Stone Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Stone Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Smooth Stone",
          "tier": "B"
        },
        {
          "name": "Smooth Stone Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Stone Bricks",
          "tier": "AA"
        },
        {
          "name": "Cracked Stone Bricks",
          "tier": "AA"
        },
        {
          "name": "Chiseled Stone Bricks",
          "tier": "AA"
        },
        {
          "name": "Stone Brick Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Stone Brick Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Stone Brick Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Mossy Stone Bricks",
          "tier": "AA"
        },
        {
          "name": "Mossy Stone Brick Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Mossy Stone Brick Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Mossy Stone Brick Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Tuff",
          "tier": "CC"
        }
      ]
    },
    {
      "name": "Cobblestone",
      "blocks": [
        {
          "name": "Cobblestone",
          "tier": "CC"
        },
        {
          "name": "Cobblestone Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Cobblestone Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Cobblestone Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Mossy Cobblestone",
          "tier": "CC"
        },
        {
          "name": "Mossy Cobblestone Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Mossy Cobblestone Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Mossy Cobblestone Wall",
          "genericPrice": "25–32 dragon eggs"
        }
      ]
    },
    {
      "name": "Diorite",
      "blocks": [
        {
          "name": "Diorite",
          "tier": "CC"
        },
        {
          "name": "Diorite Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Diorite Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Diorite Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Polished Diorite",
          "tier": "CC"
        },
        {
          "name": "Polished Diorite Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Polished Diorite Slab",
          "genericPrice": "20–32 dragon eggs"
        }
      ]
    },
    {
      "name": "Granite",
      "blocks": [
        {
          "name": "Granite",
          "tier": "CC"
        },
        {
          "name": "Granite Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Granite Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Granite Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Polished Granite",
          "tier": "CC"
        },
        {
          "name": "Polished Granite Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Polished Granite Slab",
          "genericPrice": "20–32 dragon eggs"
        }
      ]
    },
    {
      "name": "Andesite",
      "blocks": [
        {
          "name": "Andesite",
          "tier": "CC"
        },
        {
          "name": "Andesite Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Andesite Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Andesite Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Polished Andesite",
          "tier": "CC"
        },
        {
          "name": "Polished Andesite Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Polished Andesite Slab",
          "genericPrice": "20–32 dragon eggs"
        }
      ]
    },
    {
      "name": "Mud & Brick",
      "blocks": [
        {
          "name": "Packed Mud",
          "tier": "CC"
        },
        {
          "name": "Mud Bricks",
          "tier": "CC"
        },
        {
          "name": "Mud Brick Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Mud Brick Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Mud Brick Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Bricks",
          "tier": "CC"
        },
        {
          "name": "Brick Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Brick Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Brick Wall",
          "genericPrice": "25–32 dragon eggs"
        }
      ]
    },
    {
      "name": "End Stone & Purpur",
      "blocks": [
        {
          "name": "End Stone",
          "tier": "CC"
        },
        {
          "name": "End Stone Bricks",
          "tier": "CC"
        },
        {
          "name": "End Stone Brick Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "End Stone Brick Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "End Stone Brick Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Purpur Block",
          "tier": "B"
        },
        {
          "name": "Purpur Pillar",
          "tier": "B"
        },
        {
          "name": "Purpur Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Purpur Slab",
          "genericPrice": "20–32 dragon eggs"
        }
      ]
    },
    {
      "name": "Deepslate",
      "blocks": [
        {
          "name": "Deepslate",
          "tier": "CC"
        },
        {
          "name": "Chiseled Deepslate",
          "tier": "AA"
        },
        {
          "name": "Reinforced Deepslate",
          "tier": "BBB"
        },
        {
          "name": "Cobbled Deepslate",
          "tier": "CC"
        },
        {
          "name": "Cobbled Deepslate Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Cobbled Deepslate Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Cobbled Deepslate Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Polished Deepslate",
          "tier": "CC"
        },
        {
          "name": "Polished Deepslate Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Polished Deepslate Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Polished Deepslate Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Deepslate Bricks",
          "tier": "AA"
        },
        {
          "name": "Cracked Deepslate Bricks",
          "tier": "AA"
        },
        {
          "name": "Deepslate Brick Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Deepslate Brick Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Deepslate Brick Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Deepslate Tiles",
          "tier": "AA"
        },
        {
          "name": "Cracked Deepslate Tiles",
          "tier": "AA"
        },
        {
          "name": "Deepslate Tile Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Deepslate Tile Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Deepslate Tile Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Sculk",
          "tier": "CC"
        }
      ]
    },
    {
      "name": "Blackstone & Basalt",
      "blocks": [
        {
          "name": "Blackstone",
          "tier": "B"
        },
        {
          "name": "Gilded Blackstone",
          "tier": "CC"
        },
        {
          "name": "Blackstone Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Blackstone Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Blackstone Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Polished Blackstone",
          "tier": "CC"
        },
        {
          "name": "Chiseled Polished Blackstone",
          "tier": "CC"
        },
        {
          "name": "Polished Blackstone Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Polished Blackstone Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Polished Blackstone Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Polished Blackstone Bricks",
          "tier": "CC"
        },
        {
          "name": "Cracked Polished Blackstone Bricks",
          "tier": "CC"
        },
        {
          "name": "Polished Blackstone Brick Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Polished Blackstone Brick Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Polished Blackstone Brick Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Basalt",
          "tier": "CC"
        },
        {
          "name": "Smooth Basalt",
          "tier": "CC"
        },
        {
          "name": "Polished Basalt",
          "tier": "CC"
        }
      ]
    },
    {
      "name": "Quartz",
      "blocks": [
        {
          "name": "Block of Quartz",
          "tier": "BBB"
        },
        {
          "name": "Quartz Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Quartz Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Smooth Quartz",
          "tier": "AAA"
        },
        {
          "name": "Smooth Quartz Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Smooth Quartz Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Chiseled Quartz Block",
          "tier": "BB"
        },
        {
          "name": "Quartz Bricks",
          "tier": "BBB"
        },
        {
          "name": "Quartz Pillar",
          "tier": "BBB"
        }
      ]
    },
    {
      "name": "Prismarine",
      "blocks": [
        {
          "name": "Prismarine",
          "tier": "B"
        },
        {
          "name": "Prismarine Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Prismarine Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Prismarine Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Prismarine Bricks",
          "tier": "B"
        },
        {
          "name": "Prismarine Brick Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Prismarine Brick Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Dark Prismarine",
          "tier": "B"
        },
        {
          "name": "Dark Prismarine Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Dark Prismarine Slab",
          "genericPrice": "20–32 dragon eggs"
        }
      ]
    },
    {
      "name": "Nether Blocks",
      "blocks": [
        {
          "name": "Nether Bricks",
          "tier": "CC"
        },
        {
          "name": "Cracked Nether Bricks",
          "tier": "CC"
        },
        {
          "name": "Chiseled Nether Bricks"
        },
        {
          "name": "Nether Brick Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Nether Brick Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Nether Brick Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Nether Brick Fence"
        },
        {
          "name": "Red Nether Bricks",
          "tier": "CC"
        },
        {
          "name": "Red Nether Brick Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Red Nether Brick Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Red Nether Brick Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Netherrack",
          "tier": "CC"
        },
        {
          "name": "Crimson Nylium",
          "tier": "CC"
        },
        {
          "name": "Warped Nylium",
          "tier": "CC"
        },
        {
          "name": "Soul Sand",
          "tier": "CC"
        },
        {
          "name": "Soul Soil",
          "tier": "CC"
        },
        {
          "name": "Ancient Debris",
          "tier": "AAA"
        },
        {
          "name": "Magma Block",
          "tier": "CC"
        },
        {
          "name": "Respawn Anchor"
        },
        {
          "name": "Obsidian"
        },
        {
          "name": "Crying Obsidian"
        }
      ]
    },
    {
      "name": "Sandstone",
      "blocks": [
        {
          "name": "Sandstone",
          "tier": "CC"
        },
        {
          "name": "Sandstone Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Sandstone Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Sandstone Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Smooth Sandstone",
          "tier": "CC"
        },
        {
          "name": "Smooth Sandstone Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Smooth Sandstone Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Cut Sandstone",
          "tier": "CC"
        },
        {
          "name": "Cut Sandstone Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Chiseled Sandstone",
          "tier": "CC"
        },
        {
          "name": "Sand"
        },
        {
          "name": "Red Sandstone",
          "tier": "CC"
        },
        {
          "name": "Red Sandstone Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Red Sandstone Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Red Sandstone Wall",
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Smooth Red Sandstone",
          "tier": "CC"
        },
        {
          "name": "Smooth Red Sandstone Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Smooth Red Sandstone Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Cut Red Sandstone",
          "tier": "CC"
        },
        {
          "name": "Cut Red Sandstone Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Chiseled Red Sandstone",
          "tier": "CC"
        },
        {
          "name": "Red Sand"
        }
      ]
    },
    {
      "name": "Copper",
      "blocks": [
        {
          "name": "Block of Copper",
          "tier": "B"
        },
        {
          "name": "Cut Copper",
          "tier": "B"
        },
        {
          "name": "Cut Copper Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Cut Copper Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Waxed Block of Copper",
          "tier": "B"
        },
        {
          "name": "Waxed Cut Copper",
          "tier": "B"
        },
        {
          "name": "Waxed Cut Copper Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Waxed Cut Copper Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Oxidized Copper",
          "tier": "B"
        },
        {
          "name": "Oxidized Cut Copper",
          "tier": "B"
        },
        {
          "name": "Oxidized Cut Copper Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Oxidized Cut Copper Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Waxed Oxidized Copper",
          "tier": "B"
        },
        {
          "name": "Waxed Oxidized Cut Copper",
          "tier": "B"
        },
        {
          "name": "Waxed Oxidized Cut Copper Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Waxed Oxidized Cut Copper Slab",
          "genericPrice": "20–32 dragon eggs"
        }
      ]
    },
    {
      "name": "Ores",
      "blocks": [
        {
          "name": "Coal Ore",
          "tier": "B"
        },
        {
          "name": "Deepslate Coal Ore",
          "tier": "B"
        },
        {
          "name": "Iron Ore",
          "tier": "B"
        },
        {
          "name": "Deepslate Iron Ore",
          "tier": "B"
        },
        {
          "name": "Copper Ore",
          "tier": "B"
        },
        {
          "name": "Deepslate Copper Ore",
          "tier": "CC"
        },
        {
          "name": "Gold Ore",
          "tier": "B"
        },
        {
          "name": "Deepslate Gold Ore",
          "tier": "B"
        },
        {
          "name": "Emerald Ore",
          "tier": "A"
        },
        {
          "name": "Deepslate Emerald Ore",
          "tier": "A"
        },
        {
          "name": "Diamond Ore",
          "tier": "AAA"
        },
        {
          "name": "Deepslate Diamond Ore",
          "tier": "AA"
        },
        {
          "name": "Lapis Lazuli Ore",
          "tier": "BB"
        },
        {
          "name": "Deepslate Lapis Lazuli Ore",
          "tier": "BB"
        },
        {
          "name": "Redstone Ore",
          "tier": "BB"
        },
        {
          "name": "Deepslate Redstone Ore",
          "tier": "BB"
        },
        {
          "name": "Nether Quartz Ore",
          "tier": "BB"
        },
        {
          "name": "Nether Gold Ore"
        }
      ]
    },
    {
      "name": "Mineral Blocks",
      "blocks": [
        {
          "name": "Block of Raw Iron",
          "tier": "BB"
        },
        {
          "name": "Block of Raw Gold",
          "tier": "A"
        },
        {
          "name": "Block of Raw Copper",
          "tier": "B"
        },
        {
          "name": "Block of Iron",
          "tier": "A"
        },
        {
          "name": "Block of Gold",
          "tier": "AA"
        },
        {
          "name": "Block of Lapis Lazuli",
          "tier": "BB"
        },
        {
          "name": "Block of Diamond",
          "tier": "A"
        },
        {
          "name": "Block of Emerald",
          "tier": "A"
        },
        {
          "name": "Block of Redstone",
          "tier": "B"
        },
        {
          "name": "Block of Coal",
          "tier": "B"
        }
      ]
    },
    {
      "name": "Earth & Growth",
      "blocks": [
        {
          "name": "Dirt",
          "tier": "CC"
        },
        {
          "name": "Coarse Dirt",
          "tier": "CC"
        },
        {
          "name": "Rooted Dirt",
          "tier": "CC"
        },
        {
          "name": "Farmland",
          "tier": "BB"
        },
        {
          "name": "Grass Block",
          "tier": "CC"
        },
        {
          "name": "Podzol",
          "tier": "B"
        },
        {
          "name": "Dirt Path",
          "tier": "BB"
        },
        {
          "name": "Mycelium",
          "tier": "B"
        },
        {
          "name": "Mud",
          "tier": "CC"
        },
        {
          "name": "Gravel",
          "tier": "CC"
        },
        {
          "name": "Clay",
          "tier": "B"
        },
        {
          "name": "Moss Block"
        },
        {
          "name": "Azalea Leaves",
          "tier": "CC"
        },
        {
          "name": "Flowering Azalea Leaves",
          "tier": "CC"
        },
        {
          "name": "Muddy Mangrove Roots"
        },
        {
          "name": "Mangrove Roots"
        }
      ]
    },
    {
      "name": "Natural Materials",
      "blocks": [
        {
          "name": "Red Mushroom Block",
          "tier": "CC"
        },
        {
          "name": "Brown Mushroom Block",
          "tier": "CC"
        },
        {
          "name": "Mushroom Stem",
          "tier": "CC"
        },
        {
          "name": "Bone Block",
          "tier": "CC"
        },
        {
          "name": "Dried Kelp Block",
          "tier": "CC"
        },
        {
          "name": "Hay Bale",
          "tier": "CC"
        },
        {
          "name": "Melon",
          "tier": "CC"
        },
        {
          "name": "Pumpkin",
          "tier": "CC"
        },
        {
          "name": "Carved Pumpkin",
          "tier": "CC"
        },
        {
          "name": "Jack o'Lantern",
          "tier": "CC"
        },
        {
          "name": "Dripstone Block",
          "tier": "CC"
        },
        {
          "name": "Calcite",
          "tier": "CC"
        },
        {
          "name": "Block of Amethyst",
          "tier": "BB"
        }
      ]
    },
    {
      "name": "Ice & Snow",
      "blocks": [
        {
          "name": "Ice",
          "tier": "CC"
        },
        {
          "name": "Snow Block",
          "tier": "CC"
        },
        {
          "name": "Packed Ice",
          "tier": "CC"
        },
        {
          "name": "Blue Ice",
          "tier": "B"
        }
      ]
    },
    {
      "name": "Coral",
      "blocks": [
        {
          "name": "Tube Coral Block",
          "tier": "CC"
        },
        {
          "name": "Brain Coral Block",
          "tier": "CC"
        },
        {
          "name": "Horn Coral Block",
          "tier": "CC"
        },
        {
          "name": "Bubble Coral Block",
          "tier": "CC"
        },
        {
          "name": "Fire Coral Block",
          "tier": "CC"
        }
      ]
    },
    {
      "name": "Organic & Hive",
      "blocks": [
        {
          "name": "Slime Block",
          "tier": "CC"
        },
        {
          "name": "Honey Block",
          "tier": "CC"
        },
        {
          "name": "Honeycomb Block"
        },
        {
          "name": "Bee Nest",
          "tier": "CC"
        },
        {
          "name": "Beehive",
          "tier": "CC"
        }
      ]
    },
    {
      "name": "Redstone & Mechanics",
      "blocks": [
        {
          "name": "Target Block"
        },
        {
          "name": "Note Block",
          "tier": "CC"
        },
        {
          "name": "Observer",
          "tier": "CC"
        },
        {
          "name": "Piston",
          "tier": "CC"
        },
        {
          "name": "Sticky Piston",
          "tier": "CC"
        },
        {
          "name": "Daylight Detector"
        }
      ]
    },
    {
      "name": "Light Sources",
      "blocks": [
        {
          "name": "Pearlescent Froglight",
          "tier": "BB"
        },
        {
          "name": "Verdant Froglight",
          "tier": "BB"
        },
        {
          "name": "Ochre Froglight",
          "tier": "BB"
        },
        {
          "name": "Sea Lantern",
          "tier": "CC"
        },
        {
          "name": "Glowstone",
          "tier": "CC"
        },
        {
          "name": "Shroomlight",
          "tier": "B"
        },
        {
          "name": "Redstone Lamp",
          "tier": "CC"
        },
        {
          "name": "End Rod",
          "tier": "CC"
        }
      ]
    },
    {
      "name": "Utility Blocks",
      "blocks": [
        {
          "name": "Smithing Table",
          "tier": "CC"
        },
        {
          "name": "Loom",
          "tier": "CC"
        },
        {
          "name": "Lodestone",
          "tier": "B"
        },
        {
          "name": "Composter",
          "tier": "CC"
        },
        {
          "name": "Sponge",
          "tier": "B"
        },
        {
          "name": "Bookshelf",
          "tier": "CC"
        },
        {
          "name": "Petrified Oak Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Chain"
        },
        {
          "name": "Iron Bars",
          "tier": "B"
        }
      ]
    }
  ]
};
