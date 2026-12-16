# twi-ext

## 2.0.0

### Major Changes

- [#654](https://github.com/Robot-Inventor/twi-ext/pull/654) [`cd1d308`](https://github.com/Robot-Inventor/twi-ext/commit/cd1d3088d5dc5fe8ff82cc0be6d131f63ab9a843) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - feat: make `getColorScheme()` compatible with xweb

    Changed the return value of `getColorScheme()` in dark mode from `"black"` to `"dark"`, and removed `"darkblue"`, which no longer exists, from the return type.

### Patch Changes

- [#657](https://github.com/Robot-Inventor/twi-ext/pull/657) [`a925bea`](https://github.com/Robot-Inventor/twi-ext/commit/a925bea248521b15c4e82033d46af34878ff5339) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency arktype to ^3.0.10

- [#656](https://github.com/Robot-Inventor/twi-ext/pull/656) [`adf330a`](https://github.com/Robot-Inventor/twi-ext/commit/adf330ac5414c8ebdce7af8f14d7921227305791) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency @ark/aot to ^3.0.10

## 1.4.3

### Patch Changes

- [#649](https://github.com/Robot-Inventor/twi-ext/pull/649) [`0d55bd3`](https://github.com/Robot-Inventor/twi-ext/commit/0d55bd354d9694e5eeafa0964840c9d1bfd4a667) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency arktype to ^3.0.9

- [#647](https://github.com/Robot-Inventor/twi-ext/pull/647) [`e6e92ed`](https://github.com/Robot-Inventor/twi-ext/commit/e6e92ed003f01fdf466ef9f418d22cc81e3c1833) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency @ark/aot to ^3.0.7

## 1.4.2

### Patch Changes

- [#645](https://github.com/Robot-Inventor/twi-ext/pull/645) [`1d04338`](https://github.com/Robot-Inventor/twi-ext/commit/1d04338f7e51bb1b696aca8525eda7c18837d5c8) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - perf: drop per-dialog mutation observers

- [#643](https://github.com/Robot-Inventor/twi-ext/pull/643) [`19246c8`](https://github.com/Robot-Inventor/twi-ext/commit/19246c8cef62d1989c720083cfcc51ac72f35861) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - refactor: share tweet scanning

- [#646](https://github.com/Robot-Inventor/twi-ext/pull/646) [`c6cf0c7`](https://github.com/Robot-Inventor/twi-ext/commit/c6cf0c7eb9d6969b8c12cb502bb35f6214c6c246) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - refactor: share quote tweet flow

## 1.4.1

### Patch Changes

- [#641](https://github.com/Robot-Inventor/twi-ext/pull/641) [`3181bbb`](https://github.com/Robot-Inventor/twi-ext/commit/3181bbbede9dc18ee7c9867be30ee33bb3f18e17) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - perf(xweb): drop readXwebTweet check in Timeline

## 1.4.0

### Minor Changes

- [#639](https://github.com/Robot-Inventor/twi-ext/pull/639) [`714aeef`](https://github.com/Robot-Inventor/twi-ext/commit/714aeef0b09d8c5f2260536a9c2c31f80e1b35cb) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - feat: replace typia with arktype

## 1.3.3

### Patch Changes

- [#633](https://github.com/Robot-Inventor/twi-ext/pull/633) [`28835e9`](https://github.com/Robot-Inventor/twi-ext/commit/28835e9d8d262624a20777571e3c369cd3825030) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: observe xweb dialogs instead of conversations

## 1.3.2

### Patch Changes

- [#628](https://github.com/Robot-Inventor/twi-ext/pull/628) [`b53c224`](https://github.com/Robot-Inventor/twi-ext/commit/b53c2243578fa60f4abacd6138049fcd306fef60) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: fix an issue where `composeNewTweet()` would not work with the new UI

## 1.3.1

### Patch Changes

- [#626](https://github.com/Robot-Inventor/twi-ext/pull/626) [`812dda7`](https://github.com/Robot-Inventor/twi-ext/commit/812dda709e71a038d8e4f5bc0d7a5084c82d4282) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - feat: support quoting posts on xweb

## 1.3.0

### Minor Changes

- [#622](https://github.com/Robot-Inventor/twi-ext/pull/622) [`a682c13`](https://github.com/Robot-Inventor/twi-ext/commit/a682c13bb6196300a0957ddb155b2d1927be8b52) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - feat: add support for the new X client

## 1.2.2

### Patch Changes

- [#603](https://github.com/Robot-Inventor/twi-ext/pull/603) [`9a1c190`](https://github.com/Robot-Inventor/twi-ext/commit/9a1c1905577da1fb78ace3d0a3031d43f70db6ea) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency async-query to ^3.0.6

## 1.2.1

### Patch Changes

- [#600](https://github.com/Robot-Inventor/twi-ext/pull/600) [`43ec168`](https://github.com/Robot-Inventor/twi-ext/commit/43ec16808e2860dce298f04b7177a127211d4fb1) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - perf: improve performance

## 1.2.0

### Minor Changes

- [#598](https://github.com/Robot-Inventor/twi-ext/pull/598) [`d9195f4`](https://github.com/Robot-Inventor/twi-ext/commit/d9195f45c87571df058113d45334572dfcd89487) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - refactor: remove `@robot-inventor/ts-utils` from dependencies

## 1.1.9

### Patch Changes

- [#576](https://github.com/Robot-Inventor/twi-ext/pull/576) [`ed57fef`](https://github.com/Robot-Inventor/twi-ext/commit/ed57fef20336d6c9866139607cb73cd4ca5581c6) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - chore: remove unused oxlint-disable comments

## 1.1.8

### Patch Changes

- [#549](https://github.com/Robot-Inventor/twi-ext/pull/549) [`156ed6f`](https://github.com/Robot-Inventor/twi-ext/commit/156ed6f30c0a4e07ef7e066086d46ad9977fec12) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency typia to ^12.2.0

## 1.1.7

### Patch Changes

- [#545](https://github.com/Robot-Inventor/twi-ext/pull/545) [`2d38efc`](https://github.com/Robot-Inventor/twi-ext/commit/2d38efc2ac1d9aecb883657b284eaf1d1bbfb157) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency @robot-inventor/ts-utils to ^0.8.9

## 1.1.6

### Patch Changes

- [#543](https://github.com/Robot-Inventor/twi-ext/pull/543) [`32d3dc7`](https://github.com/Robot-Inventor/twi-ext/commit/32d3dc7b055313b28233297f1eff5d2c4a17cb10) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency typia to ^12.1.1

- [#541](https://github.com/Robot-Inventor/twi-ext/pull/541) [`b8be509`](https://github.com/Robot-Inventor/twi-ext/commit/b8be5096d0e275fa7f4749db89b45977155028bf) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency @robot-inventor/ts-utils to ^0.8.8

- [#542](https://github.com/Robot-Inventor/twi-ext/pull/542) [`e3faafa`](https://github.com/Robot-Inventor/twi-ext/commit/e3faafa17c83a0c0a85be0d1d9f705b4ee799571) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency async-query to ^3.0.5

## 1.1.5

### Patch Changes

- [#512](https://github.com/Robot-Inventor/twi-ext/pull/512) [`6c4b548`](https://github.com/Robot-Inventor/twi-ext/commit/6c4b54809c1ecb38937f29644de3101675febf0a) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - chore: update vulnerable dependencies

## 1.1.4

### Patch Changes

- [#505](https://github.com/Robot-Inventor/twi-ext/pull/505) [`62e2e94`](https://github.com/Robot-Inventor/twi-ext/commit/62e2e94867ee8967a4d1519422fbb34700a9a7f8) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency @robot-inventor/ts-utils to v0.8.7

- [#507](https://github.com/Robot-Inventor/twi-ext/pull/507) [`99af34d`](https://github.com/Robot-Inventor/twi-ext/commit/99af34d5b2e242f30cfa6ef5fbaf47eb014421b6) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - chore: update vulnerable dependencies

## 1.1.3

### Patch Changes

- [#491](https://github.com/Robot-Inventor/twi-ext/pull/491) [`d22b33a`](https://github.com/Robot-Inventor/twi-ext/commit/d22b33a4737f08d7092135b14c41c1645336f838) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency typia to v12.1.1

- [#495](https://github.com/Robot-Inventor/twi-ext/pull/495) [`1411039`](https://github.com/Robot-Inventor/twi-ext/commit/141103956577c4abb4e447457e3bfd77772e7535) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - chore: remove an unnecessary `eslint-disable-next-line` comment

- [#490](https://github.com/Robot-Inventor/twi-ext/pull/490) [`2bb4859`](https://github.com/Robot-Inventor/twi-ext/commit/2bb4859e542a05e4f183033864a4cee2541ece6d) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency ts-patch to v4

## 1.1.2

### Patch Changes

- [#484](https://github.com/Robot-Inventor/twi-ext/pull/484) [`dfb4ae9`](https://github.com/Robot-Inventor/twi-ext/commit/dfb4ae97bff422cb5b02c1bd201c54a4adbfc5e4) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: make `has_graduated_access` optioinal

## 1.1.1

### Patch Changes

- [#482](https://github.com/Robot-Inventor/twi-ext/pull/482) [`b3a6fdb`](https://github.com/Robot-Inventor/twi-ext/commit/b3a6fdbddaf4f2f9f59802e03db281d40367b4d3) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: make `withheld_in_countries` optional

## 1.1.0

### Minor Changes

- [#480](https://github.com/Robot-Inventor/twi-ext/pull/480) [`fce1abe`](https://github.com/Robot-Inventor/twi-ext/commit/fce1abe488410b2e1bf0f8a5bad7e6bb9fe3982f) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - feat: add type definitions for `has_graduated_access` and `mediaVisibilityResults`

## 1.0.5

### Patch Changes

- [#475](https://github.com/Robot-Inventor/twi-ext/pull/475) [`4cc0b7c`](https://github.com/Robot-Inventor/twi-ext/commit/4cc0b7c28d17f14eddceadb94dc388d84899817f) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - chore: update vulnerable dependencies

- [#473](https://github.com/Robot-Inventor/twi-ext/pull/473) [`0a177f9`](https://github.com/Robot-Inventor/twi-ext/commit/0a177f96788dc0d18a95b33219c140e3ec6279e3) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency typia to v12.0.2

## 1.0.4

### Patch Changes

- [#467](https://github.com/Robot-Inventor/twi-ext/pull/467) [`748d442`](https://github.com/Robot-Inventor/twi-ext/commit/748d4422f1b11829e2783baa683c851cc955a282) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency @robot-inventor/ts-utils to v0.8.6

- [#469](https://github.com/Robot-Inventor/twi-ext/pull/469) [`726c84b`](https://github.com/Robot-Inventor/twi-ext/commit/726c84bf66785fe7d13ca647e1cd753cbaab9c5b) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency async-query to v3.0.3

## 1.0.3

### Patch Changes

- [#464](https://github.com/Robot-Inventor/twi-ext/pull/464) [`afb8d8b`](https://github.com/Robot-Inventor/twi-ext/commit/afb8d8bd4c923b99e1872ee6dad329e34b3948c3) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps): bump picomatch

## 1.0.2

### Patch Changes

- [#460](https://github.com/Robot-Inventor/twi-ext/pull/460) [`aeeb385`](https://github.com/Robot-Inventor/twi-ext/commit/aeeb38532c6fc41c30f5ea089ec2cbb431e4b039) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency async-query to v3.0.2

- [#459](https://github.com/Robot-Inventor/twi-ext/pull/459) [`7fcccb7`](https://github.com/Robot-Inventor/twi-ext/commit/7fcccb76aec281d49b95c01dc41ccef57a5163c9) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency @robot-inventor/ts-utils to v0.8.5

## 1.0.1

### Patch Changes

- [#457](https://github.com/Robot-Inventor/twi-ext/pull/457) [`eb5de65`](https://github.com/Robot-Inventor/twi-ext/commit/eb5de658620afeed5e309042c8d77061c9f1daaf) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps-dev): bump flatted from 3.3.1 to 3.4.2

## 1.0.0

### Major Changes

- [#453](https://github.com/Robot-Inventor/twi-ext/pull/453) [`0381d1e`](https://github.com/Robot-Inventor/twi-ext/commit/0381d1ec7fa82f51d6331159e6daeaaa49c191a3) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency typia to v12

## 0.15.10

### Patch Changes

- [#446](https://github.com/Robot-Inventor/twi-ext/pull/446) [`9519192`](https://github.com/Robot-Inventor/twi-ext/commit/95191925635bc27203770a2adb5a5a57527b5055) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps): bump minimatch

## 0.15.9

### Patch Changes

- [#432](https://github.com/Robot-Inventor/twi-ext/pull/432) [`6f2ebaa`](https://github.com/Robot-Inventor/twi-ext/commit/6f2ebaa53d8ab1747d4ba30e87938ec3b23f9c89) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency typia to v11.0.3

- [#436](https://github.com/Robot-Inventor/twi-ext/pull/436) [`5c89172`](https://github.com/Robot-Inventor/twi-ext/commit/5c89172b4670abc344cc4a8999f41c72bb5ca3aa) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: `isFocalMode` acquisition error due to X spec change

- [#437](https://github.com/Robot-Inventor/twi-ext/pull/437) [`bf60377`](https://github.com/Robot-Inventor/twi-ext/commit/bf603778e94567c4fa8e88dea9181327242cc3c9) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - docs: replace Twitter and tweet to X and post

## 0.15.8

### Patch Changes

- [#429](https://github.com/Robot-Inventor/twi-ext/pull/429) [`7ee806f`](https://github.com/Robot-Inventor/twi-ext/commit/7ee806f02dbb102c30250ab8be38fd51dec87978) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency typia to v11.0.2

## 0.15.7

### Patch Changes

- [#418](https://github.com/Robot-Inventor/twi-ext/pull/418) [`c83d3f5`](https://github.com/Robot-Inventor/twi-ext/commit/c83d3f569d51c5029979cdbadec880c7329f7335) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: `onNewProfileCallback` is not called when navigating directly from one profile page to another

- [#420](https://github.com/Robot-Inventor/twi-ext/pull/420) [`ea27229`](https://github.com/Robot-Inventor/twi-ext/commit/ea27229458990758562273a6026ecc640eaf1f6c) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency typia to v11

## 0.15.6

### Patch Changes

- [#408](https://github.com/Robot-Inventor/twi-ext/pull/408) [`ab7bfd1`](https://github.com/Robot-Inventor/twi-ext/commit/ab7bfd173a6ea3766f45ec3a0b03a68ba862bde5) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency typia to v10.1.0

## 0.15.5

### Patch Changes

- [#400](https://github.com/Robot-Inventor/twi-ext/pull/400) [`dabf4ec`](https://github.com/Robot-Inventor/twi-ext/commit/dabf4ec7f7e2ce12837037345bc3f3add9a1f9f9) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency typia to v10

- [#402](https://github.com/Robot-Inventor/twi-ext/pull/402) [`9638319`](https://github.com/Robot-Inventor/twi-ext/commit/9638319581a846ece708db91708851e070e3cb03) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency typia to v10.0.2

## 0.15.4

### Patch Changes

- [#382](https://github.com/Robot-Inventor/twi-ext/pull/382) [`d7d421f`](https://github.com/Robot-Inventor/twi-ext/commit/d7d421f1b758e448ba85d9d673fcd1c312b0f05f) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency typia to v9.7.2

- [#387](https://github.com/Robot-Inventor/twi-ext/pull/387) [`e4f8810`](https://github.com/Robot-Inventor/twi-ext/commit/e4f881062839cdf3cc18a87d323a12995b68badf) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency @robot-inventor/ts-utils to v0.8.3

## 0.15.3

### Patch Changes

- [#377](https://github.com/Robot-Inventor/twi-ext/pull/377) [`d98ab90`](https://github.com/Robot-Inventor/twi-ext/commit/d98ab90d5a82c852500d37a4de1ff2d7044bccba) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency @robot-inventor/ts-utils to v0.8.2

- [#374](https://github.com/Robot-Inventor/twi-ext/pull/374) [`c7c5a9c`](https://github.com/Robot-Inventor/twi-ext/commit/c7c5a9c194427db3fa539bce55edd3842efb96b5) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency async-query to v3.0.1

## 0.15.2

### Patch Changes

- [#371](https://github.com/Robot-Inventor/twi-ext/pull/371) [`a821b68`](https://github.com/Robot-Inventor/twi-ext/commit/a821b682da901bd58ce4a79e4ba99715c21f46b1) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - chore: update vulnerable dependencies

- [#366](https://github.com/Robot-Inventor/twi-ext/pull/366) [`e1fc343`](https://github.com/Robot-Inventor/twi-ext/commit/e1fc343be23436036fe5edff8ee4936391bb2f4f) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency typia to v9.7.1

- [#370](https://github.com/Robot-Inventor/twi-ext/pull/370) [`491c36b`](https://github.com/Robot-Inventor/twi-ext/commit/491c36b37983fd866c0a3372fe249e459da578fa) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - ci: migrate from npm token to trusted publishing

- [#364](https://github.com/Robot-Inventor/twi-ext/pull/364) [`231267e`](https://github.com/Robot-Inventor/twi-ext/commit/231267e590b1048c64651149aaa83e803f75f42a) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency @robot-inventor/ts-utils to v0.8.1

## 0.15.1

### Patch Changes

- [#362](https://github.com/Robot-Inventor/twi-ext/pull/362) [`eddc0d5`](https://github.com/Robot-Inventor/twi-ext/commit/eddc0d5719158952055e3534e272bc14561b8c30) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - refactor: remove unnecessary optional chain

## 0.15.0

### Minor Changes

- [#354](https://github.com/Robot-Inventor/twi-ext/pull/354) [`7628f03`](https://github.com/Robot-Inventor/twi-ext/commit/7628f034c80ad423e858393d32ec5e16e5e017f8) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - feat: add `onColorSchemeChange()` utility and `ColorScheme` type

### Patch Changes

- [#342](https://github.com/Robot-Inventor/twi-ext/pull/342) [`d1dacfb`](https://github.com/Robot-Inventor/twi-ext/commit/d1dacfb9b7e5dcbc7d87050b9d0143fed6e10d08) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency typia to v9.3.1

## 0.14.0

### Minor Changes

- [#340](https://github.com/Robot-Inventor/twi-ext/pull/340) [`c4fe22c`](https://github.com/Robot-Inventor/twi-ext/commit/c4fe22c15b20ca683ab380c755bf472cfa554e79) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - feat: restore broken features due to X spec change and make `TweetMetadata` detection more robust

## 0.13.13

### Patch Changes

- [#317](https://github.com/Robot-Inventor/twi-ext/pull/317) [`d386412`](https://github.com/Robot-Inventor/twi-ext/commit/d3864125108b88318e8ff546541fee03061c5f60) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency typia to v8.0.4

- [#324](https://github.com/Robot-Inventor/twi-ext/pull/324) [`e24fee5`](https://github.com/Robot-Inventor/twi-ext/commit/e24fee524e6ee5db65f4da938336d0ae7f664f55) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency typia to v9

- [#326](https://github.com/Robot-Inventor/twi-ext/pull/326) [`db8d299`](https://github.com/Robot-Inventor/twi-ext/commit/db8d2997cb698cd5fee2ae46f3b7bc7c50c3658f) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency typia to v9.1.1

## 0.13.12

### Patch Changes

- [#314](https://github.com/Robot-Inventor/twi-ext/pull/314) [`8b545e3`](https://github.com/Robot-Inventor/twi-ext/commit/8b545e372d37d3bd8a9a60b4daddf6602af884b4) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency typia to v8.0.2

## 0.13.11

### Patch Changes

- [#304](https://github.com/Robot-Inventor/twi-ext/pull/304) [`6560d56`](https://github.com/Robot-Inventor/twi-ext/commit/6560d56bffdd1ffeec3470726601b9ed679c2f40) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency typescript to v5.8.2

## 0.13.10

### Patch Changes

- [#302](https://github.com/Robot-Inventor/twi-ext/pull/302) [`b5abce6`](https://github.com/Robot-Inventor/twi-ext/commit/b5abce6489582ace276086c7d8397f43288181c4) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency typia to v8

## 0.13.9

### Patch Changes

- [#299](https://github.com/Robot-Inventor/twi-ext/pull/299) [`fe95737`](https://github.com/Robot-Inventor/twi-ext/commit/fe957378fb53749d83e58a8f90bcdc42db1e9a35) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: update type definitions to match latest specification changes

## 0.13.8

### Patch Changes

- [#279](https://github.com/Robot-Inventor/twi-ext/pull/279) [`ac90004`](https://github.com/Robot-Inventor/twi-ext/commit/ac90004a4dfae5ddc8597d029cf1f1ea18096b13) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency typia to v7.6.3

## 0.13.7

### Patch Changes

- [#272](https://github.com/Robot-Inventor/twi-ext/pull/272) [`63b474a`](https://github.com/Robot-Inventor/twi-ext/commit/63b474ab27265f4d9a10975689884c45853cd758) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency async-query to v3

## 0.13.6

### Patch Changes

- [#260](https://github.com/Robot-Inventor/twi-ext/pull/260) [`56a9e07`](https://github.com/Robot-Inventor/twi-ext/commit/56a9e071cee410259f93c31f302738fc7524caa8) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: correct issue where `TweetMetadata.isPostedByCurrentUser` always returns `false`

- [#259](https://github.com/Robot-Inventor/twi-ext/pull/259) [`4278461`](https://github.com/Robot-Inventor/twi-ext/commit/42784617a8b776509d1d8f3ac97bb25898b0f014) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: resolve constant error in retrieving React props of tweet

## 0.13.5

### Patch Changes

- [#255](https://github.com/Robot-Inventor/twi-ext/pull/255) [`1611809`](https://github.com/Robot-Inventor/twi-ext/commit/161180962d20763ef92b105acdbfd3ec11584936) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency async-query to v2.0.8

## 0.13.4

### Patch Changes

- [#252](https://github.com/Robot-Inventor/twi-ext/pull/252) [`39fa1a1`](https://github.com/Robot-Inventor/twi-ext/commit/39fa1a16d0e0747be9abed950c48343fb9d5e407) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency @robot-inventor/ts-utils to v0.6.2

## 0.13.3

### Patch Changes

- [#250](https://github.com/Robot-Inventor/twi-ext/pull/250) [`9cf258a`](https://github.com/Robot-Inventor/twi-ext/commit/9cf258aebb6141e3686a72c9730d5b2be992fe8e) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency async-query to v2.0.7

## 0.13.2

### Patch Changes

- [#248](https://github.com/Robot-Inventor/twi-ext/pull/248) [`954e335`](https://github.com/Robot-Inventor/twi-ext/commit/954e335f23904a0355a79e4133d59c9888108e45) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: move typia from devDependencies to dependencies

## 0.13.1

### Patch Changes

- [#244](https://github.com/Robot-Inventor/twi-ext/pull/244) [`3a79a75`](https://github.com/Robot-Inventor/twi-ext/commit/3a79a75d3b415eab85df857e320e0a1cbb0b8c6c) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - chore: replace ts-auto-guard with typia

## 0.13.0

### Minor Changes

- [#228](https://github.com/Robot-Inventor/twi-ext/pull/228) [`a1ec3fb`](https://github.com/Robot-Inventor/twi-ext/commit/a1ec3fb52ced3be3134dfa444de58ad83a671ce0) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - refactor: replace `uuid` dependency with `crypto.randomUUID()`

### Patch Changes

- [#226](https://github.com/Robot-Inventor/twi-ext/pull/226) [`84648a7`](https://github.com/Robot-Inventor/twi-ext/commit/84648a7314653d427ed1217a4159d3e6fe99118f) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: resolve TypeScript type errors

- [#224](https://github.com/Robot-Inventor/twi-ext/pull/224) [`fc3fc4b`](https://github.com/Robot-Inventor/twi-ext/commit/fc3fc4be4bfb6a87fd2032d1b0c987e9a4230f7d) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency async-query to v2.0.6

- [#225](https://github.com/Robot-Inventor/twi-ext/pull/225) [`f1a90a8`](https://github.com/Robot-Inventor/twi-ext/commit/f1a90a834f4d10d917244e8aba0897f45ea64225) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - ci: add GitHub Actions workflow to verify build success

## 0.12.2

### Patch Changes

- [#219](https://github.com/Robot-Inventor/twi-ext/pull/219) [`1b0570c`](https://github.com/Robot-Inventor/twi-ext/commit/1b0570cc904bcdfb1a5730f7cb91ae1b53d0f2e8) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: resolve errors caused by enabling `isolatedModules`

- [#218](https://github.com/Robot-Inventor/twi-ext/pull/218) [`edaf82b`](https://github.com/Robot-Inventor/twi-ext/commit/edaf82b81fffb5fc1b0720db705efdcac7336f61) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency uuid to v11.0.3

## 0.12.1

### Patch Changes

- [#212](https://github.com/Robot-Inventor/twi-ext/pull/212) [`2b2f991`](https://github.com/Robot-Inventor/twi-ext/commit/2b2f991fa65f7fd2fa21e0eb8e3c6df9e0c1808a) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency uuid to v11

- [#215](https://github.com/Robot-Inventor/twi-ext/pull/215) [`6c64656`](https://github.com/Robot-Inventor/twi-ext/commit/6c6465649dfa269135b190dfa33bbf5db5c81b92) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency uuid to v11.0.2

## 0.12.0

### Minor Changes

- [#200](https://github.com/Robot-Inventor/twi-ext/pull/200) [`5432137`](https://github.com/Robot-Inventor/twi-ext/commit/5432137d6eb09323b25fbbf53792c28b12ccf072) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - feat: add `shouldOpenInNewTab` to `composeNewTweet()` and `Tweet.quoteTweet()`

## 0.11.4

### Patch Changes

- [#197](https://github.com/Robot-Inventor/twi-ext/pull/197) [`9791084`](https://github.com/Robot-Inventor/twi-ext/commit/9791084d97a2768f632c72f08e2e4e9fe3c7157d) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: address issue where `composeNewTweet()` fallback behavior is triggered in Chrome

## 0.11.3

### Patch Changes

- [#194](https://github.com/Robot-Inventor/twi-ext/pull/194) [`24fc916`](https://github.com/Robot-Inventor/twi-ext/commit/24fc91677a0d2aa2580a6ad2dc00635bd7cc459b) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: improve stability for the `composeNewTweet()` function

## 0.11.2

### Patch Changes

- [#192](https://github.com/Robot-Inventor/twi-ext/pull/192) [`ebead7f`](https://github.com/Robot-Inventor/twi-ext/commit/ebead7f2aef513bf4e9ea1360935b159bfe61389) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: clear tweet composer before entering specified text

## 0.11.1

### Patch Changes

- [#188](https://github.com/Robot-Inventor/twi-ext/pull/188) [`0a3d087`](https://github.com/Robot-Inventor/twi-ext/commit/0a3d08737fb12145c4e5aa5ccd3756d3243b44c3) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - feat: fallback feature for `composeNewTweet()` function

- [#191](https://github.com/Robot-Inventor/twi-ext/pull/191) [`30715a8`](https://github.com/Robot-Inventor/twi-ext/commit/30715a861b9be3dbd39395205fb59e3de933cef8) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: replace `twitter.com` to `x.com`

## 0.11.0

### Minor Changes

- [#185](https://github.com/Robot-Inventor/twi-ext/pull/185) [`c9a62b2`](https://github.com/Robot-Inventor/twi-ext/commit/c9a62b212c02cdb14e7bb535759d2d063512afc8) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - feat: add `composeNewTweet()` function

### Patch Changes

- [#183](https://github.com/Robot-Inventor/twi-ext/pull/183) [`9570a05`](https://github.com/Robot-Inventor/twi-ext/commit/9570a050f69814334da32b18ac74d799e939d25f) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - chore: run `npm audit fix`

## 0.10.0

### Minor Changes

- [#179](https://github.com/Robot-Inventor/twi-ext/pull/179) [`71f902b`](https://github.com/Robot-Inventor/twi-ext/commit/71f902b95c19fccdef60c81ed4ae95097b7deba8) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - feat: add `getColorScheme()` function

## 0.9.11

### Patch Changes

- [#171](https://github.com/Robot-Inventor/twi-ext/pull/171) [`c869508`](https://github.com/Robot-Inventor/twi-ext/commit/c8695083cbb856b1b645fd86e369faf0d3dfd24c) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency async-query to v2.0.5

## 0.9.10

### Patch Changes

- [#163](https://github.com/Robot-Inventor/twi-ext/pull/163) [`52134e9`](https://github.com/Robot-Inventor/twi-ext/commit/52134e9370d42186e91c84367aa897f7935d180e) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency typedoc-plugin-markdown to v4.2.5

## 0.9.9

### Patch Changes

- [#154](https://github.com/Robot-Inventor/twi-ext/pull/154) [`c2adce2`](https://github.com/Robot-Inventor/twi-ext/commit/c2adce29bb57c9c12f9541ca806045aa9eb2f6ec) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency async-query to v2.0.4

- [#159](https://github.com/Robot-Inventor/twi-ext/pull/159) [`b270920`](https://github.com/Robot-Inventor/twi-ext/commit/b270920d6d190cbd3b1c49875bb71e3273efc054) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: fix some ESLint errors

## 0.9.8

### Patch Changes

- [#148](https://github.com/Robot-Inventor/twi-ext/pull/148) [`8b86c55`](https://github.com/Robot-Inventor/twi-ext/commit/8b86c557cd83f603f7303ecce8b3165057704c07) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps-dev): bump @75lb/deep-merge from 1.1.1 to 1.1.2

## 0.9.7

### Patch Changes

- [#138](https://github.com/Robot-Inventor/twi-ext/pull/138) [`688a3de`](https://github.com/Robot-Inventor/twi-ext/commit/688a3de578bc93fd7a7ce028029a01d82ab7e041) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: support for the latest Twitter / X specification changes

    Supported `UserProps` type change. Users do not need to change their existing code.

## 0.9.6

### Patch Changes

- [#124](https://github.com/Robot-Inventor/twi-ext/pull/124) [`b78e83d`](https://github.com/Robot-Inventor/twi-ext/commit/b78e83dfb72374e5806f5dfb285674e07d40e00a) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency typedoc to v0.26.4

- [#118](https://github.com/Robot-Inventor/twi-ext/pull/118) [`987bc31`](https://github.com/Robot-Inventor/twi-ext/commit/987bc314a7633f4ddc30b97a4a2c6eb7a361e690) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency typedoc-plugin-markdown to v4.1.0

- [#126](https://github.com/Robot-Inventor/twi-ext/pull/126) [`0cd06c4`](https://github.com/Robot-Inventor/twi-ext/commit/0cd06c4c7b432166c82769dfec8e789cb9076102) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency typedoc-plugin-markdown to v4.2.1

- [#122](https://github.com/Robot-Inventor/twi-ext/pull/122) [`fcb5a45`](https://github.com/Robot-Inventor/twi-ext/commit/fcb5a45f862cad5c2c1e768882b3d97055340b69) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency typedoc to v0.26.2

- [#117](https://github.com/Robot-Inventor/twi-ext/pull/117) [`6d9f79b`](https://github.com/Robot-Inventor/twi-ext/commit/6d9f79b151cdbad94d8d46ae2d2e6dd3b349fdba) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency typedoc to ^0.26.0

- [#120](https://github.com/Robot-Inventor/twi-ext/pull/120) [`2f47b50`](https://github.com/Robot-Inventor/twi-ext/commit/2f47b501c3ae262d37b14a90d21aa074251bb074) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency typedoc to v0.26.1

## 0.9.5

### Patch Changes

- [#115](https://github.com/Robot-Inventor/twi-ext/pull/115) [`0043afb`](https://github.com/Robot-Inventor/twi-ext/commit/0043afb9bd23d6bf1ccfc7a09fc743107f67542c) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency @types/uuid to v10

## 0.9.4

### Patch Changes

- [#108](https://github.com/Robot-Inventor/twi-ext/pull/108) [`24a2dc4`](https://github.com/Robot-Inventor/twi-ext/commit/24a2dc4301a8080c72b12d8fafc73f4bb59bebcc) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency ts-auto-guard to v5

## 0.9.3

### Patch Changes

- [#106](https://github.com/Robot-Inventor/twi-ext/pull/106) [`8a0990d`](https://github.com/Robot-Inventor/twi-ext/commit/8a0990d0ca3b283b4375e4f5f82b7e2e30bac7c8) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency async-query to v2.0.3

## 0.9.2

### Patch Changes

- [#103](https://github.com/Robot-Inventor/twi-ext/pull/103) [`98e40b8`](https://github.com/Robot-Inventor/twi-ext/commit/98e40b87c233b92a97b00149903f364a52d68e04) Thanks [@dependabot](https://github.com/apps/dependabot)! - chore(deps-dev): bump braces from 3.0.2 to 3.0.3

## 0.9.1

### Patch Changes

- [#100](https://github.com/Robot-Inventor/twi-ext/pull/100) [`7673a42`](https://github.com/Robot-Inventor/twi-ext/commit/7673a423a011b798f91aa441576b9feb222376e7) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency uuid to v10

## 0.9.0

### Minor Changes

- [#86](https://github.com/Robot-Inventor/twi-ext/pull/86) [`b3dced3`](https://github.com/Robot-Inventor/twi-ext/commit/b3dced306d53214f1f3a4690f00bde5a7b5e6518) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - feat: add `Tweet.metadata.isFocalMode`

### Patch Changes

- [#87](https://github.com/Robot-Inventor/twi-ext/pull/87) [`a3024ee`](https://github.com/Robot-Inventor/twi-ext/commit/a3024ee2cc960c967706ac7e4d07372c4b58d2b4) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - docs: improve package description

## 0.8.5

### Patch Changes

- [#83](https://github.com/Robot-Inventor/twi-ext/pull/83) [`49c4831`](https://github.com/Robot-Inventor/twi-ext/commit/49c4831d073e47b89f0cc5d38bd479b62257a1f7) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency typedoc-plugin-markdown to v4.0.3

## 0.8.4

### Patch Changes

- [#81](https://github.com/Robot-Inventor/twi-ext/pull/81) [`92c3f56`](https://github.com/Robot-Inventor/twi-ext/commit/92c3f56241bae719c15dd0d6f0a29bbe763271ef) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - chore: exclude document generation from the build command

- [#80](https://github.com/Robot-Inventor/twi-ext/pull/80) [`4e60dc7`](https://github.com/Robot-Inventor/twi-ext/commit/4e60dc75cf812827a4e88ee940a5bf53d490b9bc) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: use a data attribute instead of a non-standard attribute

## 0.8.3

### Patch Changes

- [#77](https://github.com/Robot-Inventor/twi-ext/pull/77) [`70885b4`](https://github.com/Robot-Inventor/twi-ext/commit/70885b4f618ef039b34297a45fdc6f48332d67ba) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency async-query to v2.0.2

## 0.8.2

### Patch Changes

- [#63](https://github.com/Robot-Inventor/twi-ext/pull/63) [`ea76001`](https://github.com/Robot-Inventor/twi-ext/commit/ea76001205c6fba1f3478194a75c56db78c28f28) Thanks [@renovate](https://github.com/apps/renovate)! - chore(deps): update dependency typedoc-plugin-markdown to v4

## 0.8.1

### Patch Changes

- [#59](https://github.com/Robot-Inventor/twi-ext/pull/59) [`e55cd2d`](https://github.com/Robot-Inventor/twi-ext/commit/e55cd2d8fa0f6dc5d7ec2e51e49bc3d00578e799) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): update dependency async-query to v2.0.1

## 0.8.0

### Minor Changes

- [#58](https://github.com/Robot-Inventor/twi-ext/pull/58) [`7e44739`](https://github.com/Robot-Inventor/twi-ext/commit/7e447399aa6efaea535f3b2cf15fffd07e5d1fb8) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - feat: add `Profile` class

### Patch Changes

- [#56](https://github.com/Robot-Inventor/twi-ext/pull/56) [`19fbc82`](https://github.com/Robot-Inventor/twi-ext/commit/19fbc824eaabbe223fae85f0f2ec010bbe080cfc) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - docs: add example code

## 0.7.4

### Patch Changes

- [#52](https://github.com/Robot-Inventor/twi-ext/pull/52) [`fe6ce0d`](https://github.com/Robot-Inventor/twi-ext/commit/fe6ce0de8d2d5e9fe695b8f9a029d22504a6906a) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - feat: support npm provenance statements

## 0.7.3

### Patch Changes

- [#50](https://github.com/Robot-Inventor/twi-ext/pull/50) [`b2900c7`](https://github.com/Robot-Inventor/twi-ext/commit/b2900c79c8576bc9b2c2e4ee6e7684e9a82c8717) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - ci: enable auto-generated GitHub Releases

## 0.7.2

### Patch Changes

- [#43](https://github.com/Robot-Inventor/twi-ext/pull/43) [`15f9445`](https://github.com/Robot-Inventor/twi-ext/commit/15f9445f5c5ca4beaa52385415d794e975a30fab) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - fix: add `prepublishOnly` script to build before changeset publish

## 0.7.1

### Patch Changes

- [#42](https://github.com/Robot-Inventor/twi-ext/pull/42) [`fcd0965`](https://github.com/Robot-Inventor/twi-ext/commit/fcd0965b8ec5f88fca10c72bbce29f34fe805ec5) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - chore: change Changesets' version script

- [#38](https://github.com/Robot-Inventor/twi-ext/pull/38) [`ffe6218`](https://github.com/Robot-Inventor/twi-ext/commit/ffe62185d886955235a09af99f7505ed6a7da408) Thanks [@Robot-Inventor](https://github.com/Robot-Inventor)! - chore: use Changesets #37
