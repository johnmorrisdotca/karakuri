# Karakuri's words, in English and French

Made from `src/strings.ts`, `src/story-words.ts` and `src/tags.ts` by `pnpm docs:make`; a test fails if the lists differ from the source.

**The French has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name. `{name}` and the other braces are filled in when shown.

| Name | English | French |
| --- | --- | --- |
| `restart` | Restart | Recommencer |
| `tryAgain` | Try again | Réessayer |
| `nextLevel` | Next level | Niveau suivant |
| `previousLevel` | Previous level | Niveau précédent |
| `playAgain` | Play again | Rejouer |
| `level` | Level {n} of {total} | Niveau {n} sur {total} |
| `won` | You did it! | Réussi! |
| `lost` | Not this time | Pas cette fois |
| `wonLast` | That was the last level. Well done! | C'était le dernier niveau. Bravo! |
| `boardLabel` | {game}, level {n}. {rules} | {game}, niveau {n}. {rules} |
| `keyboardHelp` | Focus the board: arrows move the cursor, Shift moves one unit, Enter or Space taps or starts/ends a drag, Escape cancels, Home centres the cursor. | Placez le focus sur le plateau : les flèches déplacent le curseur, Maj le déplace d'une unité, Entrée ou Espace touche ou commence et termine un glissement, Échap annule, Début recentre le curseur. |
| `keyboardPosition` | Cursor {x}, {y}. | Curseur {x}, {y}. |
| `keyboardPressed` | Cursor {x}, {y}, pressing. | Curseur {x}, {y}, appuyé. |
| `statusPlaying` | Playing. | Partie en cours. |
| `statusWon` | Level won. | Niveau réussi. |
| `statusLost` | Level lost. | Niveau perdu. |
| `saveDraw` | Draw one line · ink left {ink}% | Tracez une seule ligne · encre restante : {ink} % |
| `saveSafe` | Keep him safe for {s} s | Gardez-le à l'abri pendant {s} s |
| `saveWon` | Safe! The line kept the danger off for three seconds. | À l'abri! La ligne a tenu le danger à distance pendant trois secondes. |
| `saveLostBee` | The bees got him. Close the line in round him on the side they come from. | Les abeilles l'ont eu. Fermez la ligne autour de lui du côté d'où elles viennent. |
| `saveLostRock` | A rock got him. Put a roof over his head. | Une roche l'a eu. Mettez un toit au-dessus de sa tête. |
| `saveLostFell` | He fell off. Draw a line that does not push him over the edge. | Il est tombé. Tracez une ligne qui ne le pousse pas dans le vide. |
| `grabArm` | Arm left {left}% | Longueur de bras restante : {left} % |
| `grabWon` | Got the star! | L'étoile est attrapée! |
| `grabLost` | Zap! The arm touched something red. Keep it clear of the red blobs and the laser beams. | Zap! Le bras a touché quelque chose de rouge. Gardez-le loin des boules rouges et des rayons laser. |
| `ropeCuts` | Cuts {n} | Nombre de coupes : {n} |
| `ropeWonOne` | The lantern is home after 1 cut. | La lanterne est arrivée après 1 coupe. |
| `ropeWon` | The lantern is home after {n} cuts. | La lanterne est arrivée après {n} coupes. |
| `ropeLost` | The lantern fell into the pit. Cut at a different moment, or a different rope first. | La lanterne est tombée dans le trou. Coupez à un autre moment, ou coupez d'abord une autre corde. |
| `pinPins` | Pins left {left} of {n} | Goupilles restantes : {left} sur {n} |
| `pinWon` | Saved! You pulled {n} pins. | Sauvé! Vous avez tiré {n} goupilles. |
| `pinWonOne` | Saved! You pulled 1 pin. | Sauvé! Vous avez tiré 1 goupille. |
| `pinLostLava` | The lava got the hero. Think about which pin lets the lava go, and which one it falls on. | La lave a eu le héros. Réfléchissez : quelle goupille libère la lave, et sur laquelle elle tombe. |
| `pinLostSpikes` | The hero landed on the spikes. Something has to make a safe landing first. | Le héros est tombé sur les pics. Il faut d'abord préparer un endroit sûr où atterrir. |
| `pinLostFell` | The hero fell out of the shaft. | Le héros est tombé hors du puits. |
| `nutsSlots` | Slots {used} of {slots} · plates left {left} | Emplacements : {used} sur {slots} · plaques restantes : {left} |
| `nutsWon` | Every plate has fallen, in {n} screws. | Toutes les plaques sont tombées, en {n} vis. |
| `nutsLost` | All {slots} slots are full and plates are still on. Finish one plate at a time, so its screws fall with it and free their slots. | Les {slots} emplacements sont pleins et il reste des plaques. Finissez une plaque à la fois : ses vis tombent avec elle et libèrent leurs emplacements. |
| `tubePours` | Pours {n} | Transvasements : {n} |
| `tubeWonOne` | Every tube is one colour, in 1 pour. | Chaque tube n'a qu'une couleur, en 1 transvasement. |
| `tubeWon` | Every tube is one colour, in {n} pours. | Chaque tube n'a qu'une couleur, en {n} transvasements. |
| `tubeLost` | No pour is left that does anything. Try again, and keep the empty tube free as long as you can. | Aucun transvasement utile ne reste. Réessayez, et gardez le tube vide libre le plus longtemps possible. |
| `gridMoves` | Moves {used} of {limit} · fewest possible {fewest} | Coups : {used} sur {limit} · minimum possible : {fewest} |
| `gridWon` | The key is out, in {used} moves. The fewest possible is {fewest}. | La clé est sortie, en {used} coups. Le minimum possible est {fewest}. |
| `gridWonBest` | The key is out in {used} moves: the fewest possible! | La clé est sortie en {used} coups : le minimum possible! |
| `gridLost` | Out of moves: all {limit} are used. Try again, and slide the blocks that are in the key's way first. | Plus de coups : les {limit} sont utilisés. Réessayez, et faites d'abord glisser les blocs qui bloquent la clé. |
| `noGames` | No games match this search. | Aucun jeu ne correspond à cette recherche. |
| `game_save_the_character` | Save the Character | Sauvez le personnage |
| `game_pin_rescue` | Pin Rescue | Sauvetage par goupilles |
| `game_nuts_and_bolts` | Nuts and Bolts | Écrous et boulons |
| `game_stretch_grabber` | Stretch Grabber | Bras extensible |
| `game_grid_escape` | Grid Escape | Évasion de la grille |
| `game_rope_cut` | Rope Cut | Coupez la corde |
| `game_tube_sort` | Tube Sort | Tri des tubes |
| `game_choice_story` | Choice Story | Histoire à choix |
| `rules_save_the_character` | Draw one line to shield the character, then let go. The line falls and the danger comes. Keep the character safe for three seconds. | Tracez une seule ligne pour protéger le personnage, puis relâchez. La ligne tombe et le danger arrive. Gardez le personnage à l'abri pendant trois secondes. |
| `rules_pin_rescue` | Pull the pins in the right order. Keep the hero away from the lava, and get the hero or the gold to the safe place. | Tirez les goupilles dans le bon ordre. Éloignez le héros de la lave, et amenez le héros ou l'or à l'endroit sûr. |
| `rules_nuts_and_bolts` | Tap a screw to move it to a free slot. A plate with no screw left falls away. Drop every plate before the slots fill up. | Touchez une vis pour la mettre dans un emplacement libre. Une plaque sans vis tombe. Faites tomber toutes les plaques avant que les emplacements soient pleins. |
| `rules_stretch_grabber` | Drag the stretchy arm round the pegs and walls to grab the star. Touch a red hazard or a laser and you lose. | Faites glisser le bras extensible autour des piquets et des murs pour attraper l'étoile. Touchez un danger rouge ou un laser, et c'est perdu. |
| `rules_grid_escape` | Slide the blocks along their lanes to clear the way, and take the key block out through the exit. | Faites glisser les blocs le long de leurs voies pour dégager le passage, et sortez le bloc-clé par la sortie. |
| `rules_rope_cut` | Swipe across a rope to cut it. Bring the load to the target, and do not let it fall into the pit. | Balayez une corde pour la couper. Amenez la charge jusqu'à la cible, sans la laisser tomber dans le trou. |
| `rules_tube_sort` | Tap a tube, then another, to pour the top colour across. Make every tube hold one colour. | Touchez un tube, puis un autre, pour y verser la couleur du dessus. Chaque tube doit contenir une seule couleur. |
| `rules_choice_story` | Pick the right tool at each of the three stages to finish the story. | Choisissez le bon outil à chacune des trois étapes pour finir l'histoire. |
| `story_1` | A Rainy Walk | Une promenade sous la pluie |
| `story_2` | Night in the Cave | Une nuit dans la grotte |
| `story_3` | Snow Day | Jour de neige |
| `story_4` | Treasure Island | L'île au trésor |
| `storyStage` | Stage {n} of 3 | Étape {n} sur 3 |
| `storyWon` | The story is finished with no slips: three stars! | L'histoire est finie sans faux pas : trois étoiles! |
| `storyWonSlips` | The story is finished! You slipped {n} times on the way. | L'histoire est finie! Vous avez fait {n} faux pas en chemin. |
| `storyWonSlipsOne` | The story is finished! You slipped once on the way. | L'histoire est finie! Vous avez fait un faux pas en chemin. |
| `storyPick` | Pick the tool that helps. | Choisissez l'outil qui aide. |
| `tool_umbrella` | Umbrella | Parapluie |
| `tool_sunglasses` | Sunglasses | Lunettes de soleil |
| `tool_boots` | Boots | Bottes |
| `tool_sandals` | Sandals | Sandales |
| `tool_key` | Key | Clé |
| `tool_balloon` | Balloon | Ballon |
| `tool_flashlight` | Torch | Lampe de poche |
| `tool_spoon` | Spoon | Cuillère |
| `tool_plank` | Plank | Planche |
| `tool_pillow` | Pillow | Oreiller |
| `tool_honey` | Honey | Miel |
| `tool_ball` | Ball | Balle |
| `tool_shovel` | Shovel | Pelle |
| `tool_kite` | Kite | Cerf-volant |
| `tool_scarf` | Scarf | Foulard |
| `tool_sunhat` | Sun hat | Chapeau de soleil |
| `tool_sled` | Sled | Luge |
| `tool_raft` | Raft | Radeau |
| `tool_map` | Map | Carte |
| `tool_sandwich` | Sandwich | Sandwich |
| `s11_prompt` | Rain is falling on the way home. | Il pleut sur le chemin du retour. |
| `s11_right` | Pit-pat! The umbrella keeps the rain off. | Plic-ploc! Le parapluie protège de la pluie. |
| `s11_wrong` | Splash! Sunglasses do not keep the rain off. | Splash! Des lunettes de soleil ne protègent pas de la pluie. |
| `s12_prompt` | A big muddy puddle is in the way. | Une grosse flaque de boue bloque le chemin. |
| `s12_right` | Squish! The boots splash straight through. | Sploutch! Les bottes traversent sans problème. |
| `s12_wrong` | Squelch! The sandals get stuck in the mud. | Floc! Les sandales restent coincées dans la boue. |
| `s13_prompt` | The front door is locked. | La porte d'entrée est verrouillée. |
| `s13_right` | Click! The key opens the door. Home at last! | Clic! La clé ouvre la porte. Enfin à la maison! |
| `s13_wrong` | Boing! A balloon cannot open a lock. | Boing! Un ballon ne peut pas ouvrir une serrure. |
| `s21_prompt` | It is very dark inside the cave. | Il fait très noir dans la grotte. |
| `s21_right` | Click! The torch lights up the cave. | Clic! La lampe de poche éclaire la grotte. |
| `s21_wrong` | Clink! A spoon does not give any light. | Cling! Une cuillère ne donne aucune lumière. |
| `s22_prompt` | There is a gap in the path. | Il y a un trou dans le sentier. |
| `s22_right` | Clunk! The plank makes a bridge across. | Clong! La planche fait un pont par-dessus. |
| `s22_wrong` | Flump! The pillow is too soft to stand on. | Flop! L'oreiller est trop mou pour marcher dessus. |
| `s23_prompt` | A baby bear is hungry and wants a snack. | Un bébé ours a faim et veut une collation. |
| `s23_right` | Yum! The bear cub loves the honey and lets you by. | Miam! L'ourson adore le miel et vous laisse passer. |
| `s23_wrong` | Boing! The cub wanted a snack, not a ball. | Boing! L'ourson voulait une collation, pas une balle. |
| `s31_prompt` | Deep snow blocks the path. | Une épaisse couche de neige bloque le sentier. |
| `s31_right` | Scoop! The shovel clears a way through. | Hop! La pelle dégage un passage. |
| `s31_wrong` | Whoosh! A kite cannot clear snow. | Zoum! Un cerf-volant ne peut pas déneiger. |
| `s32_prompt` | A cold wind is blowing. | Un vent froid souffle. |
| `s32_right` | Cosy! The scarf keeps the cold out. | Bien au chaud! Le foulard protège du froid. |
| `s32_wrong` | Brr! A sun hat does not keep the cold out. | Brr! Un chapeau de soleil ne protège pas du froid. |
| `s33_prompt` | A long snowy hill leads down to the village. | Une longue côte enneigée descend jusqu'au village. |
| `s33_right` | Wheee! The sled takes you all the way down. | Youpi! La luge vous mène jusqu'en bas. |
| `s33_wrong` | Slip! Sandals slide the wrong way in the snow. | Oups! Les sandales glissent dans le mauvais sens sur la neige. |
| `s41_prompt` | The island is across the sea. | L'île est de l'autre côté de la mer. |
| `s41_right` | Splish! The raft carries you across. | Plouf! Le radeau vous fait traverser. |
| `s41_wrong` | Plop! A ball cannot carry you over the sea. | Plop! Une balle ne peut pas vous faire traverser la mer. |
| `s42_prompt` | Where is the treasure buried? | Où le trésor est-il enterré? |
| `s42_right` | X marks the spot! The map shows the way. | Le X marque l'endroit! La carte montre le chemin. |
| `s42_wrong` | Munch! Tasty, but a sandwich does not show where to dig. | Miam! C'est bon, mais un sandwich ne montre pas où creuser. |
| `s43_prompt` | The treasure chest is locked. | Le coffre au trésor est verrouillé. |
| `s43_right` | Click! The key opens the chest. Shiny treasure! | Clic! La clé ouvre le coffre. Un trésor qui brille! |
| `s43_wrong` | Clink! A spoon cannot open a lock. | Cling! Une cuillère ne peut pas ouvrir une serrure. |

## Game tags

| Tag | English | French |
| --- | --- | --- |
| `physics` | Physics | Casse-tête de physique |
| `physics` search words | physics puzzles | jeux de physique, puzzles physiques |
| `line-drawing` | Line drawing | Tracé de lignes |
| `line-drawing` search words | draw a line | dessin de lignes, tracer un trait |
| `rescue` | Rescue | Sauvetage |
| `rescue` search words | save the hero | sauver le personnage |
| `pin-pulling` | Pin pulling | Retrait de goupilles |
| `pin-pulling` search words | pull pins | tirer les goupilles |
| `screw-removal` | Screw removal | Dévissage |
| `screw-removal` search words | unscrew | dévisser, retirer les vis |
| `arm-control` | Arm control | Commande du bras |
| `arm-control` search words | stretch an arm | diriger le bras |
| `sliding-block` | Sliding block | Blocs coulissants |
| `sliding-block` search words | sliding blocks | casse-tête à blocs coulissants |
| `rope-cutting` | Rope cutting | Coupe de cordes |
| `rope-cutting` search words | cut ropes | couper des cordes |
| `colour-sorting` | Colour sorting | Tri des couleurs |
| `colour-sorting` search words | sort by colour, color sorting | trier par couleur |
| `tool-choice` | Tool choice | Choix d’outils |
| `tool-choice` search words | choose a tool | choisir un outil |
| `story` | Story | Histoire |
| `story` search words | stories | récit, histoires |
