// ===================== EDIT ME =====================
// Everything you will probably want to change lives in this file.

// Your song. Put the file in assets/audio/ and write its path, for example "assets/audio/song.mp3".
// Leave it empty to use the built-in Jingle Bells.
const SONG = "assets/audio/Toddys song.mp3";

// The letter inside the envelope the capybara delivers. Use \n for a new line.
const LETTER_TITLE="Dear Toddy,";
const LETTER = `[Warm greetings from the cold, snowy lands of Antarctica!

It's me, Sana Claus! My elves and I have been keeping an eye on you all year, and after carefully reviewing your records, I'm pleased to announce that you've made it onto the NICE LIST this Christmas! So why not receive a beloved gift or two from Sana Claus (next to the christmas tree) , especially when they're things you've been wishing for?

By the way, the reindeer and I had quite an adventure getting here. The journey from my house in Antarctica to Ohio was absolutely dreadful. Between the snowstorms, the questionable navigation skills of one particular reindeer, and the complete lack of decent air signs, it was pure chaos. Only in Ohio, you know? As for my wishes for you this coming year...

I hope the coming year brings you plenty of reasons to smile. I hope you finally find Barry Allen, that the bees visit you again (let's just conveniently ignore the little incident where you ate one and pretend that's not why they haven't returned);

May your workout discipline survive every trip home, every holiday, and every sickness. May your YouTube channel absolutely take off. I hope you get to major in a field you genuinely love, publish your very own dictionary with even more new niche words, outclimb everyone at rock climbing, gain even more spiritual aura, and, of course, reach that glorious 60 push-ups-per-minute milestone.May you make countless more lovely memories with Jason, Frankie, and your family, and hopefully, may your sisters go a little easier on your self-esteem this year.

And, as the last wish, may your chess games bring you countless victories and less blunders... with perhaps a couple of losses to Sana_d2009. She has written to me requesting assistance in defeating chickenwater21 not gonna lie.

It's crazy to think that my elves and I have known you for an entire year now! It's been genuinelyyyy marveloussss getting to know you like all the little conversations we've had throughout this year. It's been quite fun discovering all the different things that go on inside your head. There's always something new to learn, discuss, or laugh about, and I hope that by this time next year (many more years as well), we'll still be friends exchanging niche conversations, sharing new things we've learned, sharing our crazy spiritual experiences, and playing plenty more chess and discord games (hopefully with a slightly improved win rate on my end).

Merry Christmas
-Sana (aka Sana Claus,Chessanator,...)]`;

// The two presents under the tree: [title, text].
const GIFT_A=["Gift #1","[Describe the first gift here.]"];
const GIFT_B=["Gift #2","[Describe the second gift here.]"];

// Your own 3D models (.glb). Put each file in assets/models/ and add a line here.
//   file    path to the .glb          pos     [x, y, z] in meters (the house is about x -7..7, z -5..5; the front door is at z 5)
//   rot     turn in degrees           height  how tall to make it in meters (auto-scales the model)
//   scale   extra size multiplier     label   text shown when you look at it
//   message text shown when clicked   solid   true = you cannot walk through it
// Tip: easier to place models live. Press M in the game, upload a .glb, move it, press "Copy setting", paste it here.
const CUSTOM_MODELS=[
 {file:"assets/models/038_abeto_pequeno.glb", pos:[-10.58,0.00,18.69], rot:0, scale:3.08, height:1.5, label:"038_abeto_pequeno"}, 
 {file:"assets/models/038_abeto_pequeno.glb", pos:[-6.83,0.00,21.67], rot:0, scale:1.33, height:1.5, label:"038_abeto_pequeno"},
 {file:"assets/models/038_abeto_pequeno.glb", pos:[5.83,0.00,16.43], rot:0, scale:3.05, height:1.5, label:"038_abeto_pequeno"},
 {file:"assets/models/038_abeto_pequeno.glb", pos:[6.58,0.00,21.77], rot:0, scale:2.14, height:1.5, label:"038_abeto_pequeno"},
 {file:"assets/models/038_abeto_pequeno.glb", pos:[-16.07,0.00,14.01], rot:0, scale:3.45, height:1.5, label:"038_abeto_pequeno"},
 {file:"assets/models/038_abeto_pequeno.glb", pos:[-16.52,0.00,20.74], rot:0, scale:1.33, height:1.5, label:"038_abeto_pequeno"},
  {file:"assets/models/038_abeto_pequeno.glb", pos:[-9.27,0.00,24.00], rot:0, scale:1.77, height:1.5, label:"038_abeto_pequeno"},
  {file:"assets/models/073_iglu.glb", pos:[-5.99,-0.50,17.34], rot:15, scale:1.00, height:1.5, label:"073_iglu"},
  {file:"assets/models/022_oso_polar.glb", pos:[-4.25,0.00,17.50], rot:15, scale:0.48, height:1.5, label:"022_oso_polar"},
  {file:"assets/models/022_oso_polar.glb", pos:[-3.98,0.00,16.07], rot:15, scale:1.00, height:1.5, label:"022_oso_polar"},
  {file:"assets/models/038_abeto_pequeno.glb", pos:[8.61,0.00,18.28], rot:0, scale:1.46, height:1.5, label:"038_abeto_pequeno"},
  {file:"assets/models/038_abeto_pequeno.glb", pos:[12.01,0.00,19.16], rot:0, scale:3.45, height:1.5, label:"038_abeto_pequeno"},
  {file:"assets/models/038_abeto_pequeno.glb", pos:[-15.96,0.00,8.73], rot:0, scale:5.56, height:1.5, label:"038_abeto_pequeno"},
  {file:"assets/models/021_pinguino.glb", pos:[-9.28,0.00,21.89], rot:45, scale:1.77, height:1.5, label:"021_pinguino"},
  {file:"assets/models/007_muneco_nieve.glb", pos:[4.50,0.00,12.71], rot:-30, scale:1.21, height:1.5, label:"007_muneco_nieve"},
  {file:"assets/models/008_muneca_nieve.glb", pos:[3.13,0.00,12.37], rot:-15, scale:1.20, height:1.5, label:"008_muneca_nieve"},
  {file:"assets/models/032_soldadito.glb", pos:[10.95,1.40,12.03], rot:0, scale:1.00, height:1.5, label:"032_soldadito"},
  {file:"assets/models/038_abeto_pequeno.glb", pos:[15.87,0.00,9.15], rot:0, scale:4.59, height:1.5, label:"038_abeto_pequeno"},
  
  {file:"assets/models/mailbox.glb", pos:[1.47,0.00,5.58], rot:0, scale:1.00, height:1.5, label:"mailbox"},
  {file:"assets/models/062_flor_pascua.glb", pos:[-5.82,0.00,1.19], rot:0, scale:0.39, height:1.5, label:"062_flor_pascua"},
  {file:"assets/models/045_guirnalda.glb", pos:[2.18,1.80,-2.24], rot:-90, scale:0.66, height:1.5, label:"045_guirnalda"},
  {file:"assets/models/044_copo_nieve.glb", pos:[6.81,1.70,1.70], rot:90, scale:0.81, height:1.5, label:"044_copo_nieve"},
  {file:"assets/models/042_carambano.glb", pos:[-1.62,1.90,7.06], rot:0, scale:0.73, height:1.5, label:"042_carambano"},
  {file:"assets/models/042_carambano.glb", pos:[-0.38,2.10,7.37], rot:0, scale:0.48, height:1.5, label:"042_carambano"},
  {file:"assets/models/101_sponge_bob.glb", pos:[8.45,0.00,23.90], rot:-45, scale:1.21, height:1.5, label:"101_sponge_bob"},
  {file:"assets/models/patrick2.glb", pos:[10.49,0.00,26.40], rot:-75, scale:1.33, height:1.5, label:"patrick2"},
  {file:"assets/models/capy2.glb", pos:[1.14,0.00,-0.93], rot:-60, scale:0.95, height:1.5, label:"capy2"},
  {file:"assets/models/005_reno.glb", pos:[-14.32,0.00,23.39], rot:105, scale:1.61, height:1.5, label:"005_reno"},
  {file:"assets/models/003_elfo.glb", pos:[-13.74,0.00,24.04], rot:75, scale:1.00, height:1.5, label:"003_elfo"},
  {file:"assets/models/005_reno.glb", pos:[-14.32,0.00,23.39], rot:105, scale:1.61, height:1.5, label:"005_reno"},
  {file:"assets/models/gary2.glb", pos:[9.28,-0.60,25.22], rot:345, scale:0.73, height:1.5, label:"gary2"},











 
];

// Name shown in the snow note at the start
const FRIEND_NAME="Toddy";

