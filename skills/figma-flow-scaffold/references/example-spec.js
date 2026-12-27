// A complete example for scripts/build-flow.js. The product is invented: an app that helps people
// care for house plants. Use it as the model for layout, naming, wording and level of detail.
// Screens are 1440 × 900. With other sizes keep the gaps, not the coordinates.

const FILE = { kit: '0:0', screen: [1440, 900], font: 'Inter' };

const SPEC = {
  pageId: '0:0',
  sectionName: 'Add a plant flow',
  heading: 'Add a plant flow',
  prefix: 'Plants / ',
  size: [11600, 5740],
  at: [0, 0],
  entries: [{ key: 'E1', x: 300, y: 760, title: 'Signed-in user', subtitle: "'My plants' in the menu" }],

  screens: [
    // Main row. Screens are centred on the decisions (y 1191).
    ['S1', 1600, 741, 'List - Default - Desktop', [
      "Header: 'My plants', button 'Add plant'",
      'A card per plant: photo, name, room, next watering',
      'Overdue plants come first',
      'Click on a card opens the plant page',
    ], 'Requirements · See my plants'],
    ['S2', 4340, 741, 'Add Plant Pop-up - Default - Desktop', [
      "Title: 'Add a plant'",
      'Fields: Name (required), Room, Water every … days',
      'Close icon',
      'Buttons: Cancel · Save',
      'Open question (client): is the photo added here or later?',
    ], 'Requirements · Add a plant'],
    ['S3', 8548, 741, 'List - Plant Added - Desktop', [
      'The new plant is in the list',
      "Success toast: 'Plant added'",
    ], 'Requirements · Add a plant'],

    // Branches. The branch of the nearest decision goes lowest, so long arrows don't cross.
    ['S5', 8148, 2041, 'Add Plant Pop-up - Save Error - Desktop', [
      "Error toast: 'Couldn't add the plant. Try again.'",
      'The window stays open, typed values are kept',
    ], 'Not in the requirements, proposal'],
    ['S4', 7564, 3141, 'Add Plant Pop-up - Name Error - Desktop', [
      'Name is highlighted as an error',
      "Text under the field: 'Enter a name'",
      'Other values are kept',
    ], 'Requirements · Add a plant'],
    ['S6', 1600, 4241, 'List - Empty - Desktop', [
      "Header: 'My plants', no button in the header",
      "Empty state: 'No plants yet' and one button 'Add plant'",
    ], 'Requirements · See my plants'],
  ],

  shapes: [
    ['diamond', 'D1', 333, 1096, 'Has any plants?'],
    ['white', 'W1', 3440, 1159, 'Page header'],
    ['dark', 'K1', 3840, 1159, "Click 'Add plant'"],
    ['white', 'W2', 6180, 1159, 'Form'],
    ['dark', 'K2', 6580, 1147, "Fill in the fields, click 'Save'", 200, 88],
    ['white', 'W3', 6180, 1459, 'Close icon, Cancel'],
    ['dark', 'K6', 6580, 1459, 'Close the window'],
    ['diamond', 'D2', 7080, 1096, 'Name is filled in?'],
    ['diamond', 'D3', 7564, 1096, 'Saved?'],
    ['pink', 'P1', 7948, 1119, 'The app plans watering reminders'],
    ['dark', 'K3', 10388, 1159, 'Click the new plant'],
    ['dark', 'K7', 9988, 2459, "Click 'Save' again"],
    ['dark', 'K4', 9404, 3559, "Type a name, click 'Save'"],
    ['dark', 'K5', 3840, 4659, "Click 'Add plant'"],
  ],

  cards: [
    ['C1', 10788, 1091, 'Plant page flow\nopen a plant', 'https://example.com/plant-page-flow'],
    ['C2', 6880, 1391, 'List\n(above)', '@S1'],
    ['C3', 10388, 2391, 'Plant added\n(above)', '@S3'],
    ['C4', 9804, 3491, 'Plant added\n(above)', '@S3'],
    ['C5', 4340, 4591, 'Add plant pop-up\n(above)', '@S2'],
  ],

  notes: [
    ['N1', 8148, 2981, 'Save Error · Proposal', 'Proposal: the requirements do not say what happens when saving fails.'],
  ],

  edges: [
    ['E1', 'D1', '', 'BOTTOM', 'TOP'],
    ['D1', 'S1', '✅ Yes'], ['D1', 'S6', '❌ No', 'BOTTOM', 'LEFT'],
    ['S1', 'W1'], ['W1', 'K1'], ['K1', 'S2'],
    ['S2', 'W2'], ['W2', 'K2'], ['K2', 'D2'],
    ['S2', 'W3'], ['W3', 'K6'], ['K6', 'C2'],
    ['D2', 'D3', '✅ Yes'], ['D2', 'S4', '❌ No', 'BOTTOM', 'LEFT'],
    ['D3', 'P1', '✅ Yes'], ['D3', 'S5', '❌ No', 'BOTTOM', 'LEFT'],
    ['P1', 'S3'], ['S3', 'K3'], ['K3', 'C1'],
    ['S5', 'K7'], ['K7', 'C3'],
    ['S4', 'K4'], ['K4', 'C4'],
    ['S6', 'K5'], ['K5', 'C5'],
  ],
};
