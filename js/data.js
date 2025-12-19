"use strict";
window.GAME_DATA = {
  worlds: [
    { id: "monde-1", name: "Monde I — Ruines" },
    { id: "monde-2", name: "Monde II — Forêt" },
    { id: "monde-3", name: "Monde III — Abysses" }
  ],
  characters: [
    {
      id: "p1",
      name: "Sage",
      role: "Grenouille",
      difficulty: "Facile",
      power: "Permet de restaurer 1 point de vie à soi ou aux alliés à portée",
      bio: "Sage est une vieille grenouille qui étudie les arts anciens, se déplaçant de temples en temples, observant les différentes pratiques religieuses et occultes du monde qu’il pouvait observer. Il s’est intéressé aux pratiques de médecine magique chinoise de ses comparses humains mais aussi au phénomène de disparition des animaux. Mystère et guérison, Sage est vraiment une victime de ces portails ? Ou bien a directement décidé de plonger dans cette aventure dangereuse..",
      image: "assets/characters/Mickey.png",
      baseStats: {
        hp: 3,
        speed: 1,
        force: 2,
        magic: 4,
        range: 0
      }
    },
    {
      id: "p2",
      name: "Freddy",
      role: "Ours",
      difficulty: "Moyen",
      power: "Permet d’avoir 2 cœurs max de plus.",
      bio: "Freddy est un ours très débrouillard, fort et protecteur. Il est le grand frère de sa famille, ses parents se sont fait tuer par des chasseurs quand ils étaient adolescents et ses frères et sœurs encore bébé. Depuis il s’est fait la promesse de toujours prendre soin de ses frères et sœurs et de les protéger. Il doit à tout prix retourner dans son monde pour retourner auprès de sa famille. Il a peur qu’ils pensent qu’il les a abandonnés.",
      image: "assets/characters/Mickey.png",
      baseStats: { 
        hp: 5, 
        speed: 1, 
        force: 4,
        magic: 1,
        range: 0
      }
    },
    {
      id: "p3",
      name: "Volt",
      role: "Frelon",
      difficulty: "Facile",
      power: "Permet d’avoir +1 de déplacement.",
      bio: "V0lt est une abeille très forte et intelligente et qui à le sens du devoir. Depuis toute petite, elle a toujours rêvé d’être une abeille accomplie qui protégerait sa reine et ne penserait qu’à faire du miel. Devenu adulte, c’est ce qu’elle est devenue, une abeille loyale et déterminée qui ne pense qu’à travailler et servir sa reine. Pour elle, être aspirée dans ce portail est comme avoir désertée ses devoirs. Elle fera tout pour retourner chez elle.",
      image: "assets/characters/Mickey.png",
      baseStats: { 
        hp: 3, 
        speed: 2, 
        force: 3,
        magic: 2,
        range: 0
      }
    },
    {
      id: "p4",
      name: "Sauria",
      role: "Caméléon",
      difficulty: "Difficile",
      power: "Si immobile, les ennemis ne se dirigent pas sur lui.",
      bio: "Sauria est très solitaire, antisociale et antipathique. Il vit sa vie tranquille dans sa forêt et ne veut la compagnie de personne. Il est seul et veut le rester. Alors quand il est absorbé dans ce portail avec tous ces animaux, pour lui c’est un cauchemar. Il ne veut pas être en compagnie de ces derniers mais si c’est pour retrouver sa tranquillité et quitter plus vite ses compagnons d’infortune, alors peut être qu’il pourra faire des concessions et s’associer à eux. Cependant, cela ne l'empêchera pas d’être méprisant et plaintif avec eux.",
      image: "assets/characters/Mickey.png",
      baseStats: { 
        hp: 3, 
        speed: 1, 
        force: 2,
        magic: 2,
        range: 0 
      }
    },
    {
      id: "p5",
      name: "Tachyon",
      role: "Lièvre",
      difficulty: "Moyen",
      power: "Permet d’avoir +1 de déplacement bonus.",
      bio: "Tachyon n’a pas toujours été le lièvre le plus rapide de sa région. Il se faisait souvent battre par ses pairs, pas assez rapide, pas assez féroce. Mais sa détermination n’a jamais failli. Il regardait souvent les humains courir et s’entraîner pour leurs jeux olympiques. Il en prit de la graine pour acquérir des compétences de courses inouïes. Mais le portail l’a absorbé avant qu’il prouve sa valeur à ses adversaires durant la période des amours. Cependant, il est prêt à se battre, à aller plus vite que la lumière, être un Tachyon.",
      image: "assets/characters/Mickey.png",
      baseStats: { 
        hp: 3, 
        speed: 2, 
        force: 3,
        magic: 2,
        range: 0 
      }
    },
    {
      id: "p6",
      name: "Virtuonya",
      role: "Chat",
      difficulty: "Facile",
      power: "Permet de jouer une partition aléatoire.)",
      bio: "Virtuonya est une chatte de compagnie tranquille et détendue. Elle fait partie d’une famille composée de 2 parents et 2 jumelles qui la gâtent et l’aiment. Elle vit une vie reposante, qu’elle chérit de tout son cœur. Quand elle est aspirée par le portail Virtuonya ne pense qu’à une chose, retrouver sa vie tranquille et facile, là où elle est traitée comme une princesse.",
      image: "assets/characters/Mickey.png",
      baseStats: { 
        hp: 3, 
        speed: 1, 
        force: 2,
        magic: 3,
        range: 0 
      }
    }
  ],

  events: [
    { id: "e1", title: "Portail activé", desc: "Les portails s'actives" },
    { id: "e2", title: "Stun", desc: "Tout le monde est figé sur place" },
    { id: "e3", title: "BOUM", desc: "Les cases risques EXPLOSENT" },
    { id: "e4", title: "Monstre", desc: "Deux nouveaux monstres apparaissent sur le plateau" }
  ],

  monsters: [
    { id: "m_base", name: "Monstre", maxHp: 5, threshold: 8 }
  ],
};
