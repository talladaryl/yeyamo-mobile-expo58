/** Vérifie que le nouveau hero remplace le bouton flottant propre à Explorer. */
'use strict';

const fs = require('fs');
const path = require('path');
const { createRunner } = require('./_test_bootstrap');

const root = path.join(__dirname, '..', '..');
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');
const { scenario, runAll } = createRunner('ExploreHeroReplacesFabTest');

scenario('La création globale reste présente et le FAB Explorer disparaît', (check) => {
  const explore = read('src/app/(tabs)/explore.tsx');
  const tabs = read('src/app/(tabs)/_layout.tsx');
  check('plus de vue animée pour un FAB Explorer', !explore.includes('<Animated.View') && !explore.includes('<MapPinPlus'));
  check('le bouton global Créer reste dans la tabbar', tabs.includes('name="create"') && tabs.includes("'/(create)/choice'"));
  check('le menu global propose la suggestion de lieu', read('src/app/(create)/choice.tsx').includes("place: '/(create)/suggest-place-step1'"));
});

scenario('Le hero conserve le parcours standard et ses textes traduits', (check) => {
  const explore = read('src/app/(tabs)/explore.tsx');
  const fr = JSON.parse(read('src/i18n/locales/fr.json'));
  const en = JSON.parse(read('src/i18n/locales/en.json'));
  check('la navigation ouvre le début du planificateur', explore.includes("const onCreateAdventure = () => router.push('/(explore)/adventure')"));
  check('le hero réutilise ce callback', explore.includes('<FeaturedRegionCard onPress={onCreateAdventure} />'));
  check('les textes français et anglais sont renseignés', ['adventureHeroTitle', 'adventureHeroSubtitle', 'adventureHeroAction'].every((key) => fr.explore.home[key] && en.explore.home[key]));
  check('la photo et le gradient sont présents', explore.includes('ADVENTURE_HERO_IMAGE') && explore.includes('<LinearGradient colors={['));
});

runAll();
