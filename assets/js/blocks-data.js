/* blocks-data.js — Infinity Block catalog (631 blocks, 36 categories).
   Catalog source: community catalog at https://swrd.io/guides/infinity-blocks/
   transcribed 2026-12-22, plus the 150 new infinity blocks
   added 2026-12-19 (Minewind changelog), identified from the
   community icon sheet and marked isNew. Prices: community spreadsheet
   "Infinity Block price chart by DjX and Patchika" (priceSource below),
   transcribed 2026-12-22, prices rechecked
   and updated 2026-12-26, rechecked 2026-12-28
   (Block of Redstone B -> A); tier legend AAA=7s ... C=<=32 dragon eggs.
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
  "priceUpdated": "2026-12-28",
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
          "tier": "B"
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
          "tier": "B"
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
          "tier": "B"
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
          "tier": "B"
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
          "tier": "B"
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
          "tier": "B"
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
          "tier": "B"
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
          "tier": "B"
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
        },
        {
          "name": "Pale Oak Log",
          "isNew": true,
          "tier": "B"
        },
        {
          "name": "Pale Oak Wood",
          "isNew": true,
          "tier": "CC"
        },
        {
          "name": "Stripped Pale Oak Log",
          "isNew": true,
          "tier": "CC"
        },
        {
          "name": "Stripped Pale Oak Wood",
          "isNew": true,
          "tier": "CC"
        },
        {
          "name": "Pale Oak Planks",
          "isNew": true
        },
        {
          "name": "Pale Oak Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Pale Oak Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Pale Oak Fence",
          "isNew": true
        },
        {
          "name": "Poplar Log",
          "isNew": true
        },
        {
          "name": "Poplar Wood",
          "isNew": true
        },
        {
          "name": "Stripped Poplar Log",
          "isNew": true
        },
        {
          "name": "Stripped Poplar Wood",
          "isNew": true
        },
        {
          "name": "Poplar Planks",
          "isNew": true
        },
        {
          "name": "Poplar Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Poplar Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Poplar Fence",
          "isNew": true
        },
        {
          "name": "Red Poplar Leaves",
          "isNew": true
        },
        {
          "name": "Orange Poplar Leaves",
          "isNew": true
        },
        {
          "name": "Yellow Poplar Leaves",
          "isNew": true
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
        },
        {
          "name": "White Concrete Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Light Gray Concrete Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Gray Concrete Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Black Concrete Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Brown Concrete Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Red Concrete Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Orange Concrete Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Yellow Concrete Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Lime Concrete Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Green Concrete Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Cyan Concrete Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Light Blue Concrete Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Blue Concrete Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Purple Concrete Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Magenta Concrete Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Pink Concrete Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "White Concrete Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Light Gray Concrete Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Gray Concrete Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Black Concrete Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Brown Concrete Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Red Concrete Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Orange Concrete Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Yellow Concrete Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Lime Concrete Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Green Concrete Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Cyan Concrete Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Light Blue Concrete Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Blue Concrete Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Purple Concrete Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Magenta Concrete Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Pink Concrete Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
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
        },
        {
          "name": "White Wool Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Light Gray Wool Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Gray Wool Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Black Wool Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Brown Wool Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Red Wool Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Orange Wool Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Yellow Wool Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Lime Wool Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Green Wool Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Cyan Wool Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Light Blue Wool Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Blue Wool Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Purple Wool Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Magenta Wool Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Pink Wool Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "White Wool Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Light Gray Wool Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Gray Wool Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Black Wool Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Brown Wool Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Red Wool Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Orange Wool Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Yellow Wool Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Lime Wool Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Green Wool Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Cyan Wool Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Light Blue Wool Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Blue Wool Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Purple Wool Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Magenta Wool Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Pink Wool Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        }
      ]
    },
    {
      "name": "Stone & Stone Brick",
      "blocks": [
        {
          "name": "Stone",
          "tier": "AA"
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
          "tier": "AA"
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
          "tier": "A"
        },
        {
          "name": "Chiseled Stone Bricks",
          "tier": "A"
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
          "tier": "BB"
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
          "tier": "AA"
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
          "tier": "BB"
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
          "tier": "B"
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
          "tier": "B"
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
          "tier": "B"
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
          "tier": "B"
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
          "tier": "B"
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
          "tier": "B"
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
          "tier": "B"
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
          "tier": "CC"
        },
        {
          "name": "Purpur Pillar",
          "tier": "C"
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
          "tier": "B"
        },
        {
          "name": "Chiseled Deepslate",
          "tier": "B"
        },
        {
          "name": "Reinforced Deepslate",
          "tier": "B"
        },
        {
          "name": "Cobbled Deepslate",
          "tier": "B"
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
          "tier": "B"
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
          "tier": "B"
        },
        {
          "name": "Cracked Deepslate Bricks",
          "tier": "B"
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
          "tier": "CC"
        },
        {
          "name": "Cracked Deepslate Tiles",
          "tier": "CC"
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
          "tier": "B"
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
          "tier": "B"
        },
        {
          "name": "Magma Block",
          "tier": "CC"
        },
        {
          "name": "Respawn Anchor",
          "tier": "B"
        },
        {
          "name": "Obsidian",
          "tier": "AA"
        },
        {
          "name": "Crying Obsidian",
          "tier": "BBB"
        }
      ]
    },
    {
      "name": "Sandstone",
      "blocks": [
        {
          "name": "Sandstone",
          "tier": "B"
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
          "tier": "B"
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
          "tier": "B"
        },
        {
          "name": "Cut Sandstone Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Chiseled Sandstone",
          "tier": "B"
        },
        {
          "name": "Sand",
          "tier": "B"
        },
        {
          "name": "Red Sandstone",
          "tier": "B"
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
          "tier": "B"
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
          "tier": "B"
        },
        {
          "name": "Cut Red Sandstone Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Chiseled Red Sandstone",
          "tier": "B"
        },
        {
          "name": "Red Sand",
          "tier": "CC"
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
          "tier": "CC"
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
          "tier": "CC"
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
          "tier": "CC"
        },
        {
          "name": "Oxidized Cut Copper",
          "tier": "CC"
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
          "tier": "CC"
        },
        {
          "name": "Waxed Oxidized Cut Copper",
          "tier": "CC"
        },
        {
          "name": "Waxed Oxidized Cut Copper Stairs",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Waxed Oxidized Cut Copper Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Copper Bulb",
          "isNew": true
        },
        {
          "name": "Oxidized Copper Bulb",
          "isNew": true
        },
        {
          "name": "Copper Grate",
          "isNew": true
        },
        {
          "name": "Oxidized Copper Grate",
          "isNew": true
        },
        {
          "name": "Copper Bars",
          "isNew": true
        },
        {
          "name": "Oxidized Copper Bars",
          "isNew": true
        },
        {
          "name": "Chiseled Copper",
          "isNew": true
        },
        {
          "name": "Oxidized Chiseled Copper",
          "isNew": true
        },
        {
          "name": "Copper Chain",
          "isNew": true
        },
        {
          "name": "Oxidized Copper Chain",
          "isNew": true
        },
        {
          "name": "Waxed Copper Bulb",
          "isNew": true
        },
        {
          "name": "Waxed Oxidized Copper Bulb",
          "isNew": true
        },
        {
          "name": "Waxed Copper Grate",
          "isNew": true
        },
        {
          "name": "Waxed Oxidized Copper Grate",
          "isNew": true
        },
        {
          "name": "Waxed Copper Bars",
          "isNew": true
        },
        {
          "name": "Waxed Oxidized Copper Bars",
          "isNew": true
        },
        {
          "name": "Waxed Chiseled Copper",
          "isNew": true
        },
        {
          "name": "Waxed Oxidized Chiseled Copper",
          "isNew": true
        },
        {
          "name": "Waxed Copper Chain",
          "isNew": true
        },
        {
          "name": "Waxed Oxidized Copper Chain",
          "isNew": true
        }
      ]
    },
    {
      "name": "Ores",
      "blocks": [
        {
          "name": "Coal Ore",
          "tier": "CC"
        },
        {
          "name": "Deepslate Coal Ore",
          "tier": "CC"
        },
        {
          "name": "Iron Ore",
          "tier": "CC"
        },
        {
          "name": "Deepslate Iron Ore",
          "tier": "CC"
        },
        {
          "name": "Copper Ore",
          "tier": "CC"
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
          "tier": "CC"
        },
        {
          "name": "Emerald Ore",
          "tier": "CC"
        },
        {
          "name": "Deepslate Emerald Ore",
          "tier": "CC"
        },
        {
          "name": "Diamond Ore",
          "tier": "CC"
        },
        {
          "name": "Deepslate Diamond Ore",
          "tier": "CC"
        },
        {
          "name": "Lapis Lazuli Ore",
          "tier": "C"
        },
        {
          "name": "Deepslate Lapis Lazuli Ore",
          "tier": "CC"
        },
        {
          "name": "Redstone Ore",
          "tier": "CC"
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
          "tier": "B"
        },
        {
          "name": "Block of Raw Copper",
          "tier": "CC"
        },
        {
          "name": "Block of Iron",
          "tier": "BB"
        },
        {
          "name": "Block of Gold",
          "tier": "B"
        },
        {
          "name": "Block of Lapis Lazuli",
          "tier": "B"
        },
        {
          "name": "Block of Diamond",
          "tier": "BBB"
        },
        {
          "name": "Block of Emerald",
          "tier": "BBB"
        },
        {
          "name": "Block of Redstone",
          "tier": "A"
        },
        {
          "name": "Block of Coal",
          "tier": "A"
        }
      ]
    },
    {
      "name": "Earth & Growth",
      "blocks": [
        {
          "name": "Dirt",
          "tier": "BBB"
        },
        {
          "name": "Coarse Dirt",
          "tier": "B"
        },
        {
          "name": "Rooted Dirt",
          "tier": "B"
        },
        {
          "name": "Farmland",
          "tier": "CC"
        },
        {
          "name": "Grass Block",
          "tier": "AAA"
        },
        {
          "name": "Podzol",
          "tier": "CC"
        },
        {
          "name": "Dirt Path",
          "tier": "CC"
        },
        {
          "name": "Mycelium",
          "tier": "CC"
        },
        {
          "name": "Mud",
          "tier": "CC"
        },
        {
          "name": "Gravel",
          "tier": "B"
        },
        {
          "name": "Clay",
          "tier": "B"
        },
        {
          "name": "Moss Block",
          "tier": "A"
        },
        {
          "name": "Azalea Leaves",
          "tier": "BB"
        },
        {
          "name": "Flowering Azalea Leaves",
          "tier": "BB"
        },
        {
          "name": "Muddy Mangrove Roots",
          "tier": "C"
        },
        {
          "name": "Mangrove Roots",
          "tier": "CC"
        },
        {
          "name": "Pale Moss Block",
          "isNew": true
        },
        {
          "name": "Pale Hanging Moss",
          "isNew": true
        }
      ]
    },
    {
      "name": "Natural Materials",
      "blocks": [
        {
          "name": "Red Mushroom Block",
          "tier": "BBB"
        },
        {
          "name": "Brown Mushroom Block",
          "tier": "BB"
        },
        {
          "name": "Mushroom Stem",
          "tier": "A"
        },
        {
          "name": "Bone Block",
          "tier": "BBB"
        },
        {
          "name": "Dried Kelp Block",
          "tier": "CC"
        },
        {
          "name": "Hay Bale",
          "tier": "BB"
        },
        {
          "name": "Melon",
          "tier": "A"
        },
        {
          "name": "Pumpkin",
          "tier": "BBB"
        },
        {
          "name": "Carved Pumpkin",
          "tier": "BBB"
        },
        {
          "name": "Jack o'Lantern",
          "tier": "BBB"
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
          "tier": "B"
        }
      ]
    },
    {
      "name": "Ice & Snow",
      "blocks": [
        {
          "name": "Ice",
          "tier": "BB"
        },
        {
          "name": "Snow Block",
          "tier": "BB"
        },
        {
          "name": "Packed Ice",
          "tier": "BB"
        },
        {
          "name": "Blue Ice",
          "tier": "BB"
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
          "tier": "BBB"
        },
        {
          "name": "Honey Block",
          "tier": "BB"
        },
        {
          "name": "Honeycomb Block",
          "tier": "CC"
        },
        {
          "name": "Bee Nest",
          "tier": "B"
        },
        {
          "name": "Beehive",
          "tier": "BB"
        }
      ]
    },
    {
      "name": "Redstone & Mechanics",
      "blocks": [
        {
          "name": "Target Block",
          "tier": "B"
        },
        {
          "name": "Note Block",
          "tier": "BB"
        },
        {
          "name": "Observer",
          "tier": "BB"
        },
        {
          "name": "Piston",
          "tier": "B"
        },
        {
          "name": "Sticky Piston",
          "tier": "BB"
        },
        {
          "name": "Daylight Detector",
          "tier": "CC"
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
          "tier": "BBB"
        },
        {
          "name": "Glowstone",
          "tier": "A"
        },
        {
          "name": "Shroomlight",
          "tier": "BBB"
        },
        {
          "name": "Redstone Lamp",
          "tier": "B"
        },
        {
          "name": "End Rod",
          "tier": "BB"
        }
      ]
    },
    {
      "name": "Utility Blocks",
      "blocks": [
        {
          "name": "Smithing Table",
          "tier": "B"
        },
        {
          "name": "Loom",
          "tier": "B"
        },
        {
          "name": "Lodestone",
          "tier": "B"
        },
        {
          "name": "Composter",
          "tier": "B"
        },
        {
          "name": "Sponge",
          "tier": "BBB"
        },
        {
          "name": "Bookshelf",
          "tier": "BBB"
        },
        {
          "name": "Petrified Oak Slab",
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Chain",
          "tier": "CC"
        },
        {
          "name": "Iron Bars",
          "tier": "CC"
        }
      ]
    },
    {
      "name": "Tuff",
      "blocks": [
        {
          "name": "Tuff Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Tuff Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Tuff Wall",
          "isNew": true,
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Chiseled Tuff",
          "isNew": true
        },
        {
          "name": "Polished Tuff",
          "isNew": true
        },
        {
          "name": "Polished Tuff Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Polished Tuff Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Polished Tuff Wall",
          "isNew": true,
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Tuff Bricks",
          "isNew": true
        },
        {
          "name": "Tuff Brick Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Tuff Brick Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Tuff Brick Wall",
          "isNew": true,
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Chiseled Tuff Bricks",
          "isNew": true
        }
      ]
    },
    {
      "name": "Resin",
      "blocks": [
        {
          "name": "Resin Bricks",
          "isNew": true
        },
        {
          "name": "Resin Brick Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Resin Brick Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Resin Brick Wall",
          "isNew": true,
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Chiseled Resin Bricks",
          "isNew": true
        }
      ]
    },
    {
      "name": "Cinnabar",
      "blocks": [
        {
          "name": "Cinnabar",
          "isNew": true
        },
        {
          "name": "Cinnabar Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Cinnabar Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Cinnabar Wall",
          "isNew": true,
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Chiseled Cinnabar",
          "isNew": true
        },
        {
          "name": "Polished Cinnabar",
          "isNew": true
        },
        {
          "name": "Polished Cinnabar Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Polished Cinnabar Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Polished Cinnabar Wall",
          "isNew": true,
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Cinnabar Bricks",
          "isNew": true
        },
        {
          "name": "Cinnabar Brick Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Cinnabar Brick Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Cinnabar Brick Wall",
          "isNew": true,
          "genericPrice": "25–32 dragon eggs"
        }
      ]
    },
    {
      "name": "Sulfur",
      "blocks": [
        {
          "name": "Sulfur",
          "isNew": true
        },
        {
          "name": "Sulfur Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Sulfur Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Sulfur Wall",
          "isNew": true,
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Chiseled Sulfur",
          "isNew": true
        },
        {
          "name": "Polished Sulfur",
          "isNew": true
        },
        {
          "name": "Polished Sulfur Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Polished Sulfur Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Polished Sulfur Wall",
          "isNew": true,
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Sulfur Bricks",
          "isNew": true
        },
        {
          "name": "Sulfur Brick Stairs",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Sulfur Brick Slab",
          "isNew": true,
          "genericPrice": "20–32 dragon eggs"
        },
        {
          "name": "Sulfur Brick Wall",
          "isNew": true,
          "genericPrice": "25–32 dragon eggs"
        },
        {
          "name": "Potent Sulfur",
          "isNew": true
        }
      ]
    }
  ]
};
