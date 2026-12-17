window.BENCHMARK_DATA = {
  "lastUpdate": 1797516048135,
  "repoUrl": "https://github.com/Checho3388/graphql-complexity",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c58a95420e3cb22d8ed2e494536cc1b0adf8d6b0",
          "message": "Merge pull request #19 from Checho3388/feat/improve-perf-add-benchmark\n\nFeat/improve perf add benchmark",
          "timestamp": "2026-02-19T20:16:43-03:00",
          "tree_id": "5678f59b216e1d30963d5c1fa533238c417d3768",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/c58a95420e3cb22d8ed2e494536cc1b0adf8d6b0"
        },
        "date": 1771543043143,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1062.6514850311244,
            "unit": "iter/sec",
            "range": "stddev: 0.0006061601319412926",
            "extra": "mean: 941.0423022847522 usec\nrounds: 569"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 388.21403854268283,
            "unit": "iter/sec",
            "range": "stddev: 0.0009807108615655378",
            "extra": "mean: 2.5758986041666634 msec\nrounds: 384"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 171.39575550751732,
            "unit": "iter/sec",
            "range": "stddev: 0.0020615440812377485",
            "extra": "mean: 5.8344502000000835 msec\nrounds: 170"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 898.0362982164091,
            "unit": "iter/sec",
            "range": "stddev: 0.0007668444574182909",
            "extra": "mean: 1.1135407354759501 msec\nrounds: 809"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 323.55422300306816,
            "unit": "iter/sec",
            "range": "stddev: 0.001466274202679611",
            "extra": "mean: 3.0906720694865335 msec\nrounds: 331"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 153.2417448288845,
            "unit": "iter/sec",
            "range": "stddev: 0.0023434485883387164",
            "extra": "mean: 6.525637000000475 msec\nrounds: 146"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 900.3930909895865,
            "unit": "iter/sec",
            "range": "stddev: 0.001080165601571073",
            "extra": "mean: 1.1106260254628781 msec\nrounds: 864"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 333.23979597646434,
            "unit": "iter/sec",
            "range": "stddev: 0.0003088838867107199",
            "extra": "mean: 3.000842072507531 msec\nrounds: 331"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 151.31153019388594,
            "unit": "iter/sec",
            "range": "stddev: 0.0032575943767872736",
            "extra": "mean: 6.608881680851622 msec\nrounds: 141"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 893.2469777772152,
            "unit": "iter/sec",
            "range": "stddev: 0.0012583538929140633",
            "extra": "mean: 1.119511204491766 msec\nrounds: 846"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 333.65762699809335,
            "unit": "iter/sec",
            "range": "stddev: 0.000247016483219177",
            "extra": "mean: 2.997084193749644 msec\nrounds: 320"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 149.80105646841284,
            "unit": "iter/sec",
            "range": "stddev: 0.004169754950876447",
            "extra": "mean: 6.675520343949381 msec\nrounds: 157"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a33ceb4da3ba14889403461181c0fc8c4339ed3f",
          "message": "Merge pull request #20 from Checho3388/v1.0.0\n\nv1.0.0 Release PR",
          "timestamp": "2026-02-19T20:37:00-03:00",
          "tree_id": "5eaac36e10688c31f6678948ae7478938821b443",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/a33ceb4da3ba14889403461181c0fc8c4339ed3f"
        },
        "date": 1771544258787,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1076.6571515874018,
            "unit": "iter/sec",
            "range": "stddev: 0.0005633382041572929",
            "extra": "mean: 928.8007779687526 usec\nrounds: 581"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 386.7439531815795,
            "unit": "iter/sec",
            "range": "stddev: 0.0009318244133513752",
            "extra": "mean: 2.585690071618241 msec\nrounds: 377"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 169.8703976339479,
            "unit": "iter/sec",
            "range": "stddev: 0.001972186038384035",
            "extra": "mean: 5.886840873563448 msec\nrounds: 174"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 903.8201221658579,
            "unit": "iter/sec",
            "range": "stddev: 0.0008037055072720953",
            "extra": "mean: 1.1064148445861801 msec\nrounds: 785"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 328.8789589346515,
            "unit": "iter/sec",
            "range": "stddev: 0.0002556979733075905",
            "extra": "mean: 3.0406323446149703 msec\nrounds: 325"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 150.205913242468,
            "unit": "iter/sec",
            "range": "stddev: 0.0024202344800707356",
            "extra": "mean: 6.657527512820102 msec\nrounds: 156"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 926.8886153407409,
            "unit": "iter/sec",
            "range": "stddev: 0.0001812661821829641",
            "extra": "mean: 1.0788782853184382 msec\nrounds: 722"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 317.4982605669389,
            "unit": "iter/sec",
            "range": "stddev: 0.00224115652304345",
            "extra": "mean: 3.1496235545176092 msec\nrounds: 321"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 155.89440606991346,
            "unit": "iter/sec",
            "range": "stddev: 0.0005315558584792041",
            "extra": "mean: 6.414598350318825 msec\nrounds: 157"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 932.6695916055461,
            "unit": "iter/sec",
            "range": "stddev: 0.0001717809076396612",
            "extra": "mean: 1.0721910620872155 msec\nrounds: 757"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 330.36103474903194,
            "unit": "iter/sec",
            "range": "stddev: 0.00024944804819781465",
            "extra": "mean: 3.026991366459662 msec\nrounds: 322"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 147.20068181518985,
            "unit": "iter/sec",
            "range": "stddev: 0.004266230190215269",
            "extra": "mean: 6.7934467943259795 msec\nrounds: 141"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Checho3388",
            "username": "Checho3388"
          },
          "committer": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Checho3388",
            "username": "Checho3388"
          },
          "distinct": true,
          "id": "b28675f7466df39c809815e7941f7d76c26f826d",
          "message": "docs: Add comprehensive Sphinx-based documentation\n\n- Introduced Sphinx-based documentation with a modern \"furo\" theme, hosted on Read the Docs.\n- Added guides for installation, getting started, custom estimators, framework integrations, and advanced usage.\n- Created a changelog following \"Keep a Changelog\" format.\n- Included a `docs/requirements.txt` file for building documentation locally.\n- Added `.readthedocs.yml` for Read the Docs configuration.\n- Updated LICENSE year to 2026.",
          "timestamp": "2026-02-19T21:46:12-03:00",
          "tree_id": "7045f7636db43a02cad9fe8f1d194a1d4a3487e5",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/b28675f7466df39c809815e7941f7d76c26f826d"
        },
        "date": 1771548443508,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1192.2631311935393,
            "unit": "iter/sec",
            "range": "stddev: 0.0005116867391828945",
            "extra": "mean: 838.7410243902532 usec\nrounds: 656"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 451.9658911004658,
            "unit": "iter/sec",
            "range": "stddev: 0.000791187199733315",
            "extra": "mean: 2.2125563448276093 msec\nrounds: 435"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 203.8074945574119,
            "unit": "iter/sec",
            "range": "stddev: 0.0004702120082980255",
            "extra": "mean: 4.906590909090947 msec\nrounds: 44"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 1016.7042884585181,
            "unit": "iter/sec",
            "range": "stddev: 0.0006503054674969161",
            "extra": "mean: 983.5701603227774 usec\nrounds: 867"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 376.89620983046257,
            "unit": "iter/sec",
            "range": "stddev: 0.0011324948884666192",
            "extra": "mean: 2.653250348285076 msec\nrounds: 379"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 174.14319992392308,
            "unit": "iter/sec",
            "range": "stddev: 0.0025899236944209574",
            "extra": "mean: 5.742400509677462 msec\nrounds: 155"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 1008.0046614814553,
            "unit": "iter/sec",
            "range": "stddev: 0.0008872833409733987",
            "extra": "mean: 992.0589043014038 usec\nrounds: 930"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 374.2071642037811,
            "unit": "iter/sec",
            "range": "stddev: 0.0016402873645285343",
            "extra": "mean: 2.672316555263577 msec\nrounds: 380"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 177.69496564842933,
            "unit": "iter/sec",
            "range": "stddev: 0.0022410958591569095",
            "extra": "mean: 5.627621448648729 msec\nrounds: 185"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 985.2943209834444,
            "unit": "iter/sec",
            "range": "stddev: 0.0013936665482910556",
            "extra": "mean: 1.0149251636829466 msec\nrounds: 782"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 386.52284496747774,
            "unit": "iter/sec",
            "range": "stddev: 0.0002195176778255223",
            "extra": "mean: 2.5871692010446123 msec\nrounds: 383"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 175.13338958056323,
            "unit": "iter/sec",
            "range": "stddev: 0.0032831558513623685",
            "extra": "mean: 5.709933453551924 msec\nrounds: 183"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "db4f6353965b1bd808cf2a3fafc3284ff6d614cc",
          "message": "Change package ecosystem from poetry to pip",
          "timestamp": "2026-02-20T13:33:45-03:00",
          "tree_id": "4a2166659f0cd77defc5fb79bfde850f15db75f5",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/db4f6353965b1bd808cf2a3fafc3284ff6d614cc"
        },
        "date": 1771605261524,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1067.670566663205,
            "unit": "iter/sec",
            "range": "stddev: 0.0005914916112690875",
            "extra": "mean: 936.6184956519913 usec\nrounds: 575"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 389.0335934603051,
            "unit": "iter/sec",
            "range": "stddev: 0.0008991749821887588",
            "extra": "mean: 2.5704721052631525 msec\nrounds: 380"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 170.47119257531713,
            "unit": "iter/sec",
            "range": "stddev: 0.0020774444644619406",
            "extra": "mean: 5.866093765714595 msec\nrounds: 175"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 906.6632122682074,
            "unit": "iter/sec",
            "range": "stddev: 0.0007632414417491577",
            "extra": "mean: 1.1029453786906067 msec\nrounds: 779"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 322.84513210161276,
            "unit": "iter/sec",
            "range": "stddev: 0.0016404462744139085",
            "extra": "mean: 3.097460362776226 msec\nrounds: 317"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 147.31515367929737,
            "unit": "iter/sec",
            "range": "stddev: 0.0027101570530847006",
            "extra": "mean: 6.788167917721372 msec\nrounds: 158"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 887.9385796711002,
            "unit": "iter/sec",
            "range": "stddev: 0.001256790133573956",
            "extra": "mean: 1.1262040223214633 msec\nrounds: 672"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 331.97466826944,
            "unit": "iter/sec",
            "range": "stddev: 0.0002500015255909203",
            "extra": "mean: 3.0122780307694192 msec\nrounds: 325"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 157.85481025702225,
            "unit": "iter/sec",
            "range": "stddev: 0.0005127910317366445",
            "extra": "mean: 6.334935238094935 msec\nrounds: 21"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 929.1345020603543,
            "unit": "iter/sec",
            "range": "stddev: 0.00017636675679232476",
            "extra": "mean: 1.0762704406977694 msec\nrounds: 860"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 317.23772913135485,
            "unit": "iter/sec",
            "range": "stddev: 0.002407061194233732",
            "extra": "mean: 3.1522101823706534 msec\nrounds: 329"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 155.781981216068,
            "unit": "iter/sec",
            "range": "stddev: 0.0006621103633569201",
            "extra": "mean: 6.41922764233567 msec\nrounds: 137"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "632d75630a6ac0b88d1ee09d3b6e6259b8fe279a",
          "message": "Merge pull request #21 from Checho3388/dependabot/pip/python-packages-cd67abcace\n\nchore(deps): bump the python-packages group with 8 updates",
          "timestamp": "2026-02-20T13:42:44-03:00",
          "tree_id": "a0420f582ad2eef264ab74da534b74d2f517aade",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/632d75630a6ac0b88d1ee09d3b6e6259b8fe279a"
        },
        "date": 1771605803258,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1083.2773880742527,
            "unit": "iter/sec",
            "range": "stddev: 0.0005962665798322805",
            "extra": "mean: 923.1245948719604 usec\nrounds: 585"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 398.0638747184477,
            "unit": "iter/sec",
            "range": "stddev: 0.00026645037663291913",
            "extra": "mean: 2.5121596394731984 msec\nrounds: 380"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 181.56597372434945,
            "unit": "iter/sec",
            "range": "stddev: 0.0016862971446740703",
            "extra": "mean: 5.507639892473376 msec\nrounds: 186"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 931.7491292367346,
            "unit": "iter/sec",
            "range": "stddev: 0.0005313839244542826",
            "extra": "mean: 1.0732502651429092 msec\nrounds: 875"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 329.8558079249814,
            "unit": "iter/sec",
            "range": "stddev: 0.0009151064601875103",
            "extra": "mean: 3.031627686929886 msec\nrounds: 329"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 161.682714692681,
            "unit": "iter/sec",
            "range": "stddev: 0.0014550244595091409",
            "extra": "mean: 6.1849530538917135 msec\nrounds: 167"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 951.9635192121509,
            "unit": "iter/sec",
            "range": "stddev: 0.00015903123204137682",
            "extra": "mean: 1.0504604218737335 msec\nrounds: 64"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 328.1845407041012,
            "unit": "iter/sec",
            "range": "stddev: 0.0008601589992985279",
            "extra": "mean: 3.047066134969542 msec\nrounds: 326"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 161.26353582815386,
            "unit": "iter/sec",
            "range": "stddev: 0.0014144366788019923",
            "extra": "mean: 6.201029853801686 msec\nrounds: 171"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 923.3438867433325,
            "unit": "iter/sec",
            "range": "stddev: 0.0005414429244438041",
            "extra": "mean: 1.0830201123949998 msec\nrounds: 952"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 329.58005749363116,
            "unit": "iter/sec",
            "range": "stddev: 0.0008400225429310218",
            "extra": "mean: 3.0341641651644053 msec\nrounds: 333"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 161.63692278058417,
            "unit": "iter/sec",
            "range": "stddev: 0.0012751037167167754",
            "extra": "mean: 6.186705257668517 msec\nrounds: 163"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8c3666d2751a31989f9bf7be506d02cb7436131f",
          "message": "Update README links to latest documentation",
          "timestamp": "2026-02-20T13:53:56-03:00",
          "tree_id": "7cd409eb40a5e98b7ed021336910e80ca2c25263",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/8c3666d2751a31989f9bf7be506d02cb7436131f"
        },
        "date": 1771606474877,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1081.0507090652877,
            "unit": "iter/sec",
            "range": "stddev: 0.0004330061465350975",
            "extra": "mean: 925.025987786117 usec\nrounds: 655"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 392.0998017549145,
            "unit": "iter/sec",
            "range": "stddev: 0.0008644266983182797",
            "extra": "mean: 2.5503710930847627 msec\nrounds: 376"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 183.18336714891973,
            "unit": "iter/sec",
            "range": "stddev: 0.0011269760293454827",
            "extra": "mean: 5.459010911110972 msec\nrounds: 180"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 920.717539246438,
            "unit": "iter/sec",
            "range": "stddev: 0.0005628345519570168",
            "extra": "mean: 1.0861094281080501 msec\nrounds: 925"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 324.3684442235559,
            "unit": "iter/sec",
            "range": "stddev: 0.0008996598245861402",
            "extra": "mean: 3.0829139449545107 msec\nrounds: 327"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 160.0559826131192,
            "unit": "iter/sec",
            "range": "stddev: 0.0013322270305539301",
            "extra": "mean: 6.247813944057057 msec\nrounds: 143"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 920.7259691434454,
            "unit": "iter/sec",
            "range": "stddev: 0.00047018139524731455",
            "extra": "mean: 1.0860994840085847 msec\nrounds: 938"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 326.80172285864904,
            "unit": "iter/sec",
            "range": "stddev: 0.0009464479225285454",
            "extra": "mean: 3.0599593883797493 msec\nrounds: 327"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 161.64064927851453,
            "unit": "iter/sec",
            "range": "stddev: 0.0012208440549064865",
            "extra": "mean: 6.186562628048793 msec\nrounds: 164"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 922.4291642641824,
            "unit": "iter/sec",
            "range": "stddev: 0.000501360948719361",
            "extra": "mean: 1.0840940841215654 msec\nrounds: 951"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 327.41489615659,
            "unit": "iter/sec",
            "range": "stddev: 0.0008120200390087748",
            "extra": "mean: 3.0542287835362822 msec\nrounds: 328"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 158.05162139473595,
            "unit": "iter/sec",
            "range": "stddev: 0.0019442312300037537",
            "extra": "mean: 6.327046765958111 msec\nrounds: 141"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "093ae71639e77e4e8b32b76c0cc3470c9ff460d5",
          "message": "Merge pull request #22 from Checho3388/dependabot/pip/python-packages-71a2cf5209\n\nchore(deps): bump strawberry-graphql from 0.298.0 to 0.307.1 in the python-packages group",
          "timestamp": "2026-02-26T20:39:27-03:00",
          "tree_id": "a7bfa53355d6fc277f6f49492074fb350e2e2d02",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/093ae71639e77e4e8b32b76c0cc3470c9ff460d5"
        },
        "date": 1772149201205,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1094.5597658396885,
            "unit": "iter/sec",
            "range": "stddev: 0.0005387835499125758",
            "extra": "mean: 913.6093169228204 usec\nrounds: 650"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 404.0972454775306,
            "unit": "iter/sec",
            "range": "stddev: 0.0002655585254637903",
            "extra": "mean: 2.4746518596489766 msec\nrounds: 285"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 183.81803025612297,
            "unit": "iter/sec",
            "range": "stddev: 0.0018868904123639269",
            "extra": "mean: 5.440162744680973 msec\nrounds: 188"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 908.4436599435954,
            "unit": "iter/sec",
            "range": "stddev: 0.0006253033170036027",
            "extra": "mean: 1.100783729463299 msec\nrounds: 913"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 328.9360970889924,
            "unit": "iter/sec",
            "range": "stddev: 0.0010396167625249812",
            "extra": "mean: 3.040104168711693 msec\nrounds: 326"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 164.25703124628316,
            "unit": "iter/sec",
            "range": "stddev: 0.0014075957407111862",
            "extra": "mean: 6.088019443749859 msec\nrounds: 160"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 931.989579623842,
            "unit": "iter/sec",
            "range": "stddev: 0.0006112665183855699",
            "extra": "mean: 1.0729733699421913 msec\nrounds: 865"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 330.99973352044157,
            "unit": "iter/sec",
            "range": "stddev: 0.0011959852626091275",
            "extra": "mean: 3.021150468504057 msec\nrounds: 254"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 160.84795542676576,
            "unit": "iter/sec",
            "range": "stddev: 0.002179526617740141",
            "extra": "mean: 6.217051359756333 msec\nrounds: 164"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 921.1363306174165,
            "unit": "iter/sec",
            "range": "stddev: 0.0006303213526809476",
            "extra": "mean: 1.0856156323024662 msec\nrounds: 873"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 333.60136090211404,
            "unit": "iter/sec",
            "range": "stddev: 0.001068269293334358",
            "extra": "mean: 2.997589689969586 msec\nrounds: 329"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 163.80290817698443,
            "unit": "iter/sec",
            "range": "stddev: 0.0015676053993949157",
            "extra": "mean: 6.104897715976618 msec\nrounds: 169"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5a7b6bace854fc0126679d708b74a55ba7c36bef",
          "message": "Merge pull request #24 from Checho3388/dependabot/pip/python-packages-ab68d75d2a",
          "timestamp": "2026-03-12T22:01:24-03:00",
          "tree_id": "d959cd6eeeda01330cd3dbd2cb2b5fd7bc6d54ad",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/5a7b6bace854fc0126679d708b74a55ba7c36bef"
        },
        "date": 1773363722473,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1100.3008218402297,
            "unit": "iter/sec",
            "range": "stddev: 0.0004204890856577659",
            "extra": "mean: 908.8423639705379 usec\nrounds: 816"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 402.2370821698011,
            "unit": "iter/sec",
            "range": "stddev: 0.0006562306363297108",
            "extra": "mean: 2.486095997429342 msec\nrounds: 389"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 187.15364162277646,
            "unit": "iter/sec",
            "range": "stddev: 0.001056174655275704",
            "extra": "mean: 5.3432035376345075 msec\nrounds: 186"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 934.531568275073,
            "unit": "iter/sec",
            "range": "stddev: 0.0005023017399757271",
            "extra": "mean: 1.0700548102893586 msec\nrounds: 933"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 337.1154668723714,
            "unit": "iter/sec",
            "range": "stddev: 0.0007402670917643683",
            "extra": "mean: 2.966342687499978 msec\nrounds: 336"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 165.56179538160492,
            "unit": "iter/sec",
            "range": "stddev: 0.001008007369794716",
            "extra": "mean: 6.040040805882122 msec\nrounds: 170"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 939.7648854394602,
            "unit": "iter/sec",
            "range": "stddev: 0.00040892173918028927",
            "extra": "mean: 1.0640959409037425 msec\nrounds: 863"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 336.5175751346467,
            "unit": "iter/sec",
            "range": "stddev: 0.0007212170138285429",
            "extra": "mean: 2.971612997032569 msec\nrounds: 337"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 163.33138344010413,
            "unit": "iter/sec",
            "range": "stddev: 0.001470344630856236",
            "extra": "mean: 6.122522071006113 msec\nrounds: 169"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 934.1373163236608,
            "unit": "iter/sec",
            "range": "stddev: 0.000448480017483138",
            "extra": "mean: 1.0705064261168207 msec\nrounds: 873"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 336.75441236136,
            "unit": "iter/sec",
            "range": "stddev: 0.0008194436946324364",
            "extra": "mean: 2.9695230805971837 msec\nrounds: 335"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 165.64285520254623,
            "unit": "iter/sec",
            "range": "stddev: 0.0011327488667529858",
            "extra": "mean: 6.037085021126998 msec\nrounds: 142"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a65f70bc79a31af213757ad39d57ff704c0f3c7a",
          "message": "Merge pull request #25 from Checho3388/dependabot/pip/python-packages-76c3bf9125\n\nchore(deps): bump strawberry-graphql from 0.311.1 to 0.311.3 in the python-packages group",
          "timestamp": "2026-03-19T09:09:35-03:00",
          "tree_id": "6e416fd771200b0c3ba3ce894529b984ddedd398",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/a65f70bc79a31af213757ad39d57ff704c0f3c7a"
        },
        "date": 1773922212591,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1107.2508655103304,
            "unit": "iter/sec",
            "range": "stddev: 0.000658446419918456",
            "extra": "mean: 903.1376999999918 usec\nrounds: 610"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 422.8690063571766,
            "unit": "iter/sec",
            "range": "stddev: 0.0009022368056016098",
            "extra": "mean: 2.3647985190840624 msec\nrounds: 393"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 197.27544248288305,
            "unit": "iter/sec",
            "range": "stddev: 0.0013949425995328638",
            "extra": "mean: 5.069054654822365 msec\nrounds: 197"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 1011.0040431453875,
            "unit": "iter/sec",
            "range": "stddev: 0.0005554258124074208",
            "extra": "mean: 989.1157278549033 usec\nrounds: 937"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 350.633640611382,
            "unit": "iter/sec",
            "range": "stddev: 0.0013255601507522025",
            "extra": "mean: 2.851979628242033 msec\nrounds: 347"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 174.44739070537267,
            "unit": "iter/sec",
            "range": "stddev: 0.0015934847540619035",
            "extra": "mean: 5.732387259886953 msec\nrounds: 177"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 974.7749053179384,
            "unit": "iter/sec",
            "range": "stddev: 0.0008799248729532659",
            "extra": "mean: 1.0258778663098984 msec\nrounds: 374"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 353.5275809814532,
            "unit": "iter/sec",
            "range": "stddev: 0.0009904620724695721",
            "extra": "mean: 2.828633616714794 msec\nrounds: 347"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 174.92244700299915,
            "unit": "iter/sec",
            "range": "stddev: 0.0013315448609158018",
            "extra": "mean: 5.716819179775449 msec\nrounds: 178"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 1011.874203592343,
            "unit": "iter/sec",
            "range": "stddev: 0.0005809406870882943",
            "extra": "mean: 988.2651385417403 usec\nrounds: 960"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 349.6515883685827,
            "unit": "iter/sec",
            "range": "stddev: 0.0013628427817584505",
            "extra": "mean: 2.8599898678162368 msec\nrounds: 348"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 174.5674858744097,
            "unit": "iter/sec",
            "range": "stddev: 0.0014545325726367411",
            "extra": "mean: 5.728443615894411 msec\nrounds: 151"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "80d2b172e35e106cd410687b025d8696c78d6a93",
          "message": "Merge pull request #28 from Checho3388/dependabot/pip/python-packages-ac3ea464e1",
          "timestamp": "2026-04-25T14:11:00-03:00",
          "tree_id": "a99a159484c09bcbef0834e1a6634a4142a1cbe8",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/80d2b172e35e106cd410687b025d8696c78d6a93"
        },
        "date": 1777137096873,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1095.4194194605343,
            "unit": "iter/sec",
            "range": "stddev: 0.0004411086499073",
            "extra": "mean: 912.8923426357313 usec\nrounds: 645"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 398.38796089608877,
            "unit": "iter/sec",
            "range": "stddev: 0.0008618269371762779",
            "extra": "mean: 2.510116012920454 msec\nrounds: 387"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 188.53402779182753,
            "unit": "iter/sec",
            "range": "stddev: 0.0005211649300855343",
            "extra": "mean: 5.304082301281783 msec\nrounds: 156"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 926.4103545903672,
            "unit": "iter/sec",
            "range": "stddev: 0.0005429816260232991",
            "extra": "mean: 1.0794352578692539 msec\nrounds: 826"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 337.15459184099944,
            "unit": "iter/sec",
            "range": "stddev: 0.0007996136559635652",
            "extra": "mean: 2.965998459459201 msec\nrounds: 333"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 161.84129156155996,
            "unit": "iter/sec",
            "range": "stddev: 0.0015848521203823663",
            "extra": "mean: 6.1788928545446495 msec\nrounds: 165"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 932.1692161611863,
            "unit": "iter/sec",
            "range": "stddev: 0.0004979314989704627",
            "extra": "mean: 1.0727665993070992 msec\nrounds: 866"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 329.12813111731754,
            "unit": "iter/sec",
            "range": "stddev: 0.0008423181232721474",
            "extra": "mean: 3.038330380952914 msec\nrounds: 336"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 163.93821988954159,
            "unit": "iter/sec",
            "range": "stddev: 0.0011935451347953835",
            "extra": "mean: 6.09985884117676 msec\nrounds: 170"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 930.7507562952613,
            "unit": "iter/sec",
            "range": "stddev: 0.0004883280332953296",
            "extra": "mean: 1.0744014906637054 msec\nrounds: 964"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 331.55258609009513,
            "unit": "iter/sec",
            "range": "stddev: 0.0008293873909870814",
            "extra": "mean: 3.016112803681353 msec\nrounds: 326"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 163.49201441355822,
            "unit": "iter/sec",
            "range": "stddev: 0.001193773897893889",
            "extra": "mean: 6.116506690476443 msec\nrounds: 168"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e7d199f7d27b24577ad61205b368cdad32e62498",
          "message": "Merge pull request #29 from Checho3388/dependabot/pip/python-packages-eab8c2d400\n\nchore(deps): bump the python-packages group with 6 updates",
          "timestamp": "2026-06-11T08:56:24-03:00",
          "tree_id": "da8afb2ac49a80a4966ec0f3d1a77cfec696a3db",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/e7d199f7d27b24577ad61205b368cdad32e62498"
        },
        "date": 1781179020938,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1157.7978201274595,
            "unit": "iter/sec",
            "range": "stddev: 0.0006138871338869955",
            "extra": "mean: 863.7086567410465 usec\nrounds: 638"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 420.3028526960102,
            "unit": "iter/sec",
            "range": "stddev: 0.00028576618942082225",
            "extra": "mean: 2.3792367660261013 msec\nrounds: 312"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 189.5137238127295,
            "unit": "iter/sec",
            "range": "stddev: 0.0017923371209746454",
            "extra": "mean: 5.276662712765664 msec\nrounds: 188"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 974.3076115832768,
            "unit": "iter/sec",
            "range": "stddev: 0.0009318385941913891",
            "extra": "mean: 1.026369893975243 msec\nrounds: 830"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 353.3710521191633,
            "unit": "iter/sec",
            "range": "stddev: 0.0010980132860427866",
            "extra": "mean: 2.8298865852282127 msec\nrounds: 352"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 160.36117572582614,
            "unit": "iter/sec",
            "range": "stddev: 0.0030644379701519056",
            "extra": "mean: 6.235923349113673 msec\nrounds: 169"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 963.2768665645837,
            "unit": "iter/sec",
            "range": "stddev: 0.0009795528311914933",
            "extra": "mean: 1.038123134386467 msec\nrounds: 759"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 340.3005760161966,
            "unit": "iter/sec",
            "range": "stddev: 0.0015743960851265755",
            "extra": "mean: 2.9385786286544664 msec\nrounds: 342"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 165.04656437375564,
            "unit": "iter/sec",
            "range": "stddev: 0.0021941469105279067",
            "extra": "mean: 6.058896189656231 msec\nrounds: 174"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 974.9221722970244,
            "unit": "iter/sec",
            "range": "stddev: 0.0009586734910318062",
            "extra": "mean: 1.025722902212686 msec\nrounds: 859"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 345.770553576114,
            "unit": "iter/sec",
            "range": "stddev: 0.0013475146328218112",
            "extra": "mean: 2.892091271675832 msec\nrounds: 346"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 162.6142364318076,
            "unit": "iter/sec",
            "range": "stddev: 0.003023295895307002",
            "extra": "mean: 6.149523079545072 msec\nrounds: 176"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "75d288d96344ab895a9440eb27033ae2f2ea921b",
          "message": "Merge pull request #31 from Checho3388/dependabot/pip/python-packages-c96a309353",
          "timestamp": "2026-08-27T07:50:18-03:00",
          "tree_id": "9c0e5801ea28a89858b5b2c988b29fc0a9c51de3",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/75d288d96344ab895a9440eb27033ae2f2ea921b"
        },
        "date": 1787827850811,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1193.8193837726062,
            "unit": "iter/sec",
            "range": "stddev: 0.0004943105956868743",
            "extra": "mean: 837.6476488762356 usec\nrounds: 712"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 430.6331803673486,
            "unit": "iter/sec",
            "range": "stddev: 0.0008263371274266851",
            "extra": "mean: 2.3221619828433964 msec\nrounds: 408"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 200.90252123309855,
            "unit": "iter/sec",
            "range": "stddev: 0.0011849506362976354",
            "extra": "mean: 4.97753832984377 msec\nrounds: 191"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 1014.4220370163341,
            "unit": "iter/sec",
            "range": "stddev: 0.0005460156618265804",
            "extra": "mean: 985.7830010685169 usec\nrounds: 936"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 363.0109540643377,
            "unit": "iter/sec",
            "range": "stddev: 0.0003096626299566141",
            "extra": "mean: 2.7547378083328216 msec\nrounds: 360"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 173.24003095113324,
            "unit": "iter/sec",
            "range": "stddev: 0.0017200381826892564",
            "extra": "mean: 5.772337920454859 msec\nrounds: 176"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 1017.7244335287163,
            "unit": "iter/sec",
            "range": "stddev: 0.000523753921309546",
            "extra": "mean: 982.5842507610228 usec\nrounds: 985"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 366.54506989566016,
            "unit": "iter/sec",
            "range": "stddev: 0.000266379763082256",
            "extra": "mean: 2.7281774661016653 msec\nrounds: 354"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 174.12664616193456,
            "unit": "iter/sec",
            "range": "stddev: 0.0017901451059457953",
            "extra": "mean: 5.742946424581213 msec\nrounds: 179"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 1013.4151902563607,
            "unit": "iter/sec",
            "range": "stddev: 0.0005843277192326225",
            "extra": "mean: 986.762394736784 usec\nrounds: 874"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 364.73807753512006,
            "unit": "iter/sec",
            "range": "stddev: 0.00027328011344322274",
            "extra": "mean: 2.741693455089595 msec\nrounds: 334"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 173.16579788279375,
            "unit": "iter/sec",
            "range": "stddev: 0.0016960167319318418",
            "extra": "mean: 5.774812418078332 msec\nrounds: 177"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fbdaaa00baf32dd7c9f81f82b322413f82c8d538",
          "message": "Update dependabot configuration for Python packages",
          "timestamp": "2026-10-02T11:27:47-03:00",
          "tree_id": "a772f02a35885d0826c863b12068741693b02faf",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/fbdaaa00baf32dd7c9f81f82b322413f82c8d538"
        },
        "date": 1790951299700,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1453.6551952618615,
            "unit": "iter/sec",
            "range": "stddev: 0.00045402422526703406",
            "extra": "mean: 687.9210443160559 usec\nrounds: 1038"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 570.3436524277437,
            "unit": "iter/sec",
            "range": "stddev: 0.0004696516135019397",
            "extra": "mean: 1.7533288846879718 msec\nrounds: 529"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 267.4748874287175,
            "unit": "iter/sec",
            "range": "stddev: 0.0007653803120440687",
            "extra": "mean: 3.738668738636264 msec\nrounds: 264"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 1242.282229627425,
            "unit": "iter/sec",
            "range": "stddev: 0.00039766447706116574",
            "extra": "mean: 804.9700592593292 usec\nrounds: 1215"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 477.69684538413935,
            "unit": "iter/sec",
            "range": "stddev: 0.0006741805155127291",
            "extra": "mean: 2.093377860169563 msec\nrounds: 472"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 235.481143829683,
            "unit": "iter/sec",
            "range": "stddev: 0.0009607314662173899",
            "extra": "mean: 4.246624522612615 msec\nrounds: 199"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 1230.42530128589,
            "unit": "iter/sec",
            "range": "stddev: 0.0005122586147885879",
            "extra": "mean: 812.7271106624046 usec\nrounds: 1238"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 478.7153054795577,
            "unit": "iter/sec",
            "range": "stddev: 0.0006797926440068576",
            "extra": "mean: 2.0889242281448266 msec\nrounds: 469"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 232.59130095440204,
            "unit": "iter/sec",
            "range": "stddev: 0.0011473122647180241",
            "extra": "mean: 4.299386932772878 msec\nrounds: 238"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 1234.67580968511,
            "unit": "iter/sec",
            "range": "stddev: 0.0004401786517460691",
            "extra": "mean: 809.9292074532817 usec\nrounds: 805"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 477.26421626944153,
            "unit": "iter/sec",
            "range": "stddev: 0.0006169816875634317",
            "extra": "mean: 2.095275459401812 msec\nrounds: 468"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 235.67787765304064,
            "unit": "iter/sec",
            "range": "stddev: 0.0008784147685626277",
            "extra": "mean: 4.243079621890419 msec\nrounds: 201"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a6cef7faaef8744676a54da0786493cb62c12be0",
          "message": "Merge pull request #36 from Checho3388/fix/graphql-core-3.3-compat\n\nfix: support graphql-core 3.3 where empty AST node lists are None",
          "timestamp": "2026-11-10T20:15:59-03:00",
          "tree_id": "f92435b36a102a238cf2eb8d85b3a13ba0e18dc2",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/a6cef7faaef8744676a54da0786493cb62c12be0"
        },
        "date": 1794352592476,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1127.6192911310586,
            "unit": "iter/sec",
            "range": "stddev: 0.0004368690118135097",
            "extra": "mean: 886.824132812547 usec\nrounds: 768"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 410.1964637111285,
            "unit": "iter/sec",
            "range": "stddev: 0.0008417007632357786",
            "extra": "mean: 2.437856218829393 msec\nrounds: 393"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 190.06893386782758,
            "unit": "iter/sec",
            "range": "stddev: 0.0016239619685112336",
            "extra": "mean: 5.26124906185559 msec\nrounds: 194"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 967.1688968313262,
            "unit": "iter/sec",
            "range": "stddev: 0.0005419360475891621",
            "extra": "mean: 1.0339455738043648 msec\nrounds: 962"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 349.232046675633,
            "unit": "iter/sec",
            "range": "stddev: 0.00028427494732440685",
            "extra": "mean: 2.86342564927554 msec\nrounds: 345"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 166.47060220484033,
            "unit": "iter/sec",
            "range": "stddev: 0.001765257400350677",
            "extra": "mean: 6.007066633720172 msec\nrounds: 172"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 960.1449776327614,
            "unit": "iter/sec",
            "range": "stddev: 0.0005665127803364694",
            "extra": "mean: 1.0415093796204624 msec\nrounds: 1001"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 343.97875662252216,
            "unit": "iter/sec",
            "range": "stddev: 0.0008878925356577133",
            "extra": "mean: 2.907156272727002 msec\nrounds: 341"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 163.37331182830934,
            "unit": "iter/sec",
            "range": "stddev: 0.0016790462441268286",
            "extra": "mean: 6.120950777143516 msec\nrounds: 175"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 934.5741703665758,
            "unit": "iter/sec",
            "range": "stddev: 0.0003254905871108359",
            "extra": "mean: 1.070006032381316 msec\nrounds: 525"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 344.4296590185385,
            "unit": "iter/sec",
            "range": "stddev: 0.0009494975272553498",
            "extra": "mean: 2.903350434017578 msec\nrounds: 341"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 168.66729681030785,
            "unit": "iter/sec",
            "range": "stddev: 0.001316441300232981",
            "extra": "mean: 5.928831604650977 msec\nrounds: 172"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6058b71083282126d84500c2872c5c734d9ceb6f",
          "message": "Merge pull request #35 from Checho3388/dependabot/pip/python-packages-1ca550a36c\n\nchore(deps-python): bump the python-packages group across 1 directory with 6 updates",
          "timestamp": "2026-11-11T06:22:32-03:00",
          "tree_id": "51bda561421d9e4bb40a449586bb3583908e7cea",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/6058b71083282126d84500c2872c5c734d9ceb6f"
        },
        "date": 1794388991454,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1397.01931606169,
            "unit": "iter/sec",
            "range": "stddev: 0.0007402354290452051",
            "extra": "mean: 715.8097160883076 usec\nrounds: 951"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 552.9441565329922,
            "unit": "iter/sec",
            "range": "stddev: 0.0007985940940279503",
            "extra": "mean: 1.8085008914283256 msec\nrounds: 525"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 219.53730718703062,
            "unit": "iter/sec",
            "range": "stddev: 0.0018128710852155895",
            "extra": "mean: 4.555034462311543 msec\nrounds: 199"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 1231.0491242878725,
            "unit": "iter/sec",
            "range": "stddev: 0.0007810543256446193",
            "extra": "mean: 812.3152685547558 usec\nrounds: 1024"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 470.46389387549016,
            "unit": "iter/sec",
            "range": "stddev: 0.0009582904501532985",
            "extra": "mean: 2.1255616276148355 msec\nrounds: 478"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 196.4392729841569,
            "unit": "iter/sec",
            "range": "stddev: 0.0024949054766605005",
            "extra": "mean: 5.0906317499996625 msec\nrounds: 188"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 1206.7983575360659,
            "unit": "iter/sec",
            "range": "stddev: 0.0009749160267774142",
            "extra": "mean: 828.6388473727388 usec\nrounds: 1199"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 459.70807401679406,
            "unit": "iter/sec",
            "range": "stddev: 0.0010033469583502293",
            "extra": "mean: 2.1752935319632174 msec\nrounds: 438"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 198.32869910649782,
            "unit": "iter/sec",
            "range": "stddev: 0.002010210309705912",
            "extra": "mean: 5.042134620481847 msec\nrounds: 166"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 1232.7426629563952,
            "unit": "iter/sec",
            "range": "stddev: 0.0007151751045029589",
            "extra": "mean: 811.1993119486707 usec\nrounds: 1247"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 475.14162879124643,
            "unit": "iter/sec",
            "range": "stddev: 0.0008095724873843749",
            "extra": "mean: 2.104635627368593 msec\nrounds: 475"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 196.11596892627506,
            "unit": "iter/sec",
            "range": "stddev: 0.0019525602484637779",
            "extra": "mean: 5.09902383510608 msec\nrounds: 188"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "452d7940d9cf344544b2474c7f6cf30d14971c0a",
          "message": "Merge pull request #37 from Checho3388/dependabot/pip/python-packages-2128a4b2e9\n\nchore(deps-python): bump graphql-core from 3.3.1 to 3.3.2 in the python-packages group",
          "timestamp": "2026-11-19T07:11:27-03:00",
          "tree_id": "ef3cb6a4d61054f514926fd177f05bad9be82216",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/452d7940d9cf344544b2474c7f6cf30d14971c0a"
        },
        "date": 1795083120830,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1376.7501979863455,
            "unit": "iter/sec",
            "range": "stddev: 0.0006629741413195513",
            "extra": "mean: 726.3481795481957 usec\nrounds: 841"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 608.6917225899924,
            "unit": "iter/sec",
            "range": "stddev: 0.0010040216604884796",
            "extra": "mean: 1.6428677487924184 msec\nrounds: 414"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 241.57782036532504,
            "unit": "iter/sec",
            "range": "stddev: 0.0014319397547453803",
            "extra": "mean: 4.139452862385108 msec\nrounds: 218"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 1238.903193426878,
            "unit": "iter/sec",
            "range": "stddev: 0.0006981943259790006",
            "extra": "mean: 807.1655681457581 usec\nrounds: 1262"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 550.2778824917685,
            "unit": "iter/sec",
            "range": "stddev: 0.0005415040339444442",
            "extra": "mean: 1.8172636622642355 msec\nrounds: 530"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 219.00504129765534,
            "unit": "iter/sec",
            "range": "stddev: 0.0017541494229743196",
            "extra": "mean: 4.566104935643351 msec\nrounds: 202"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 1237.4616559175468,
            "unit": "iter/sec",
            "range": "stddev: 0.0007524757264411767",
            "extra": "mean: 808.1058473351444 usec\nrounds: 1107"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 566.4055445247319,
            "unit": "iter/sec",
            "range": "stddev: 0.00007155469836030327",
            "extra": "mean: 1.7655194403845307 msec\nrounds: 520"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 216.01120599328672,
            "unit": "iter/sec",
            "range": "stddev: 0.0020705179206279177",
            "extra": "mean: 4.629389458762979 msec\nrounds: 194"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 1255.0219356863875,
            "unit": "iter/sec",
            "range": "stddev: 0.0006406592515925899",
            "extra": "mean: 796.7988220485463 usec\nrounds: 1152"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 549.5223012020552,
            "unit": "iter/sec",
            "range": "stddev: 0.0006115510564045456",
            "extra": "mean: 1.8197623605312199 msec\nrounds: 527"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 212.6281325507194,
            "unit": "iter/sec",
            "range": "stddev: 0.00194198884417821",
            "extra": "mean: 4.703046525423742 msec\nrounds: 177"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "74d47d37c252d448053db5118280dfabbbc8114f",
          "message": "Merge pull request #38 from Checho3388/v1.1.0\n\nBump version from 1.0.0 to 1.1.0",
          "timestamp": "2026-11-19T07:26:40-03:00",
          "tree_id": "461a5e5d7bd483dd4af2475a744b2fe046d84361",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/74d47d37c252d448053db5118280dfabbbc8114f"
        },
        "date": 1795084040057,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 974.785202857277,
            "unit": "iter/sec",
            "range": "stddev: 0.0010726061505890881",
            "extra": "mean: 1.0258670290324614 msec\nrounds: 620"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 431.0934626103755,
            "unit": "iter/sec",
            "range": "stddev: 0.001505365497863841",
            "extra": "mean: 2.319682590278121 msec\nrounds: 432"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 167.60358539225834,
            "unit": "iter/sec",
            "range": "stddev: 0.0021270640232671323",
            "extra": "mean: 5.966459474357941 msec\nrounds: 156"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 881.4888856131291,
            "unit": "iter/sec",
            "range": "stddev: 0.001076241413351063",
            "extra": "mean: 1.1344442525834448 msec\nrounds: 871"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 383.35856692322665,
            "unit": "iter/sec",
            "range": "stddev: 0.0011955965069482307",
            "extra": "mean: 2.6085239415042603 msec\nrounds: 359"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 151.63851502689164,
            "unit": "iter/sec",
            "range": "stddev: 0.0025570618271199804",
            "extra": "mean: 6.594630657143139 msec\nrounds: 140"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 875.9686348779704,
            "unit": "iter/sec",
            "range": "stddev: 0.0011216960054616896",
            "extra": "mean: 1.1415933860911678 msec\nrounds: 834"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 400.4998290995387,
            "unit": "iter/sec",
            "range": "stddev: 0.0000860185174071165",
            "extra": "mean: 2.4968799668362998 msec\nrounds: 392"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 147.62493964129578,
            "unit": "iter/sec",
            "range": "stddev: 0.003143536566513838",
            "extra": "mean: 6.773923176055719 msec\nrounds: 142"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 888.3080722058907,
            "unit": "iter/sec",
            "range": "stddev: 0.0009560942136712114",
            "extra": "mean: 1.1257355767540762 msec\nrounds: 912"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 400.7412041861361,
            "unit": "iter/sec",
            "range": "stddev: 0.00012488624194890817",
            "extra": "mean: 2.495376042079068 msec\nrounds: 404"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 145.90298579762072,
            "unit": "iter/sec",
            "range": "stddev: 0.0025739403911713564",
            "extra": "mean: 6.853869333332775 msec\nrounds: 144"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fbd65b0da9698ceb4dac403f690842c18cd916cd",
          "message": "Merge pull request #39 from Checho3388/feat/validation-rule-integrations\n\nAdd validation rule for Ariadne/Graphene, security policy, docs",
          "timestamp": "2026-12-15T17:03:18-03:00",
          "tree_id": "bac280108c7298d90ab7a1073bc769548deb28bb",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/fbd65b0da9698ceb4dac403f690842c18cd916cd"
        },
        "date": 1797365031047,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1236.4254684657512,
            "unit": "iter/sec",
            "range": "stddev: 0.001046373435882169",
            "extra": "mean: 808.7830811515671 usec\nrounds: 764"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 566.7209878969328,
            "unit": "iter/sec",
            "range": "stddev: 0.0014697984182293386",
            "extra": "mean: 1.7645367321068157 msec\nrounds: 489"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 227.88161813266953,
            "unit": "iter/sec",
            "range": "stddev: 0.002301182964961505",
            "extra": "mean: 4.388243370370549 msec\nrounds: 216"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 1113.617024740846,
            "unit": "iter/sec",
            "range": "stddev: 0.0011410713548467948",
            "extra": "mean: 897.9747774893382 usec\nrounds: 1155"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 526.7033085453605,
            "unit": "iter/sec",
            "range": "stddev: 0.0010098199575559836",
            "extra": "mean: 1.8986020854165158 msec\nrounds: 480"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 207.14247964133654,
            "unit": "iter/sec",
            "range": "stddev: 0.002732759337532077",
            "extra": "mean: 4.827595004807715 msec\nrounds: 208"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 1082.5775217087437,
            "unit": "iter/sec",
            "range": "stddev: 0.001067718429532744",
            "extra": "mean: 923.7213778664062 usec\nrounds: 1003"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 519.5308391255852,
            "unit": "iter/sec",
            "range": "stddev: 0.0010164327442009602",
            "extra": "mean: 1.9248135523255663 msec\nrounds: 516"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 202.88941736433156,
            "unit": "iter/sec",
            "range": "stddev: 0.0026896657364912707",
            "extra": "mean: 4.928793295336272 msec\nrounds: 193"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 1096.3292413090576,
            "unit": "iter/sec",
            "range": "stddev: 0.0009749223888358163",
            "extra": "mean: 912.1347514237266 usec\nrounds: 1054"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 520.1610189898123,
            "unit": "iter/sec",
            "range": "stddev: 0.0009781131898245203",
            "extra": "mean: 1.9224816229829513 msec\nrounds: 496"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 203.3368657454722,
            "unit": "iter/sec",
            "range": "stddev: 0.0029893152416374295",
            "extra": "mean: 4.917947349752869 msec\nrounds: 203"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2bcea85eb5a67719bd168d1c47a4cfb75a9c7d6",
          "message": "Merge pull request #40 from Checho3388/release/1.2.0\n\nBump version from 1.1.0 to 1.2.0",
          "timestamp": "2026-12-15T17:30:49-03:00",
          "tree_id": "77cb5c84613f6b6e488a225b884e3f1845e3e33f",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/f2bcea85eb5a67719bd168d1c47a4cfb75a9c7d6"
        },
        "date": 1797366682504,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1009.3644112392693,
            "unit": "iter/sec",
            "range": "stddev: 0.0006793618402021524",
            "extra": "mean: 990.7224673913636 usec\nrounds: 828"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 440.91237193043577,
            "unit": "iter/sec",
            "range": "stddev: 0.001033756642812248",
            "extra": "mean: 2.2680243596289316 msec\nrounds: 431"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 174.5357639483337,
            "unit": "iter/sec",
            "range": "stddev: 0.001499440787415814",
            "extra": "mean: 5.729484762194763 msec\nrounds: 164"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 915.3483432069424,
            "unit": "iter/sec",
            "range": "stddev: 0.0006356494839346066",
            "extra": "mean: 1.0924802643947316 msec\nrounds: 851"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 406.87053859548024,
            "unit": "iter/sec",
            "range": "stddev: 0.000052369633089455717",
            "extra": "mean: 2.4577842461929205 msec\nrounds: 394"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 160.20091154912092,
            "unit": "iter/sec",
            "range": "stddev: 0.0016781182756867886",
            "extra": "mean: 6.242161735099612 msec\nrounds: 151"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 918.6831777377066,
            "unit": "iter/sec",
            "range": "stddev: 0.0005871894284774508",
            "extra": "mean: 1.0885145436782018 msec\nrounds: 870"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 398.21293684981043,
            "unit": "iter/sec",
            "range": "stddev: 0.0007573262238388335",
            "extra": "mean: 2.511219268542144 msec\nrounds: 391"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 159.6894024403423,
            "unit": "iter/sec",
            "range": "stddev: 0.0016955873540444254",
            "extra": "mean: 6.2621563154360596 msec\nrounds: 149"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 920.3805366613942,
            "unit": "iter/sec",
            "range": "stddev: 0.00067805843724962",
            "extra": "mean: 1.0865071132723199 msec\nrounds: 874"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 401.0761234066898,
            "unit": "iter/sec",
            "range": "stddev: 0.0005763448017750115",
            "extra": "mean: 2.49329227455907 msec\nrounds: 397"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 157.9885900380608,
            "unit": "iter/sec",
            "range": "stddev: 0.0018893952236647951",
            "extra": "mean: 6.329571013698467 msec\nrounds: 146"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "834ed8a874a3940f417c767c560ed6e158c03111",
          "message": "Merge pull request #42 from Checho3388/dependabot/pip/pygments-2.20.0\n\nchore(deps-python): bump pygments from 2.19.2 to 2.20.0",
          "timestamp": "2026-12-16T12:44:07-03:00",
          "tree_id": "b72a67c0c541e8b118e165a75ad816a606320a53",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/834ed8a874a3940f417c767c560ed6e158c03111"
        },
        "date": 1797435881428,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1081.6775713613379,
            "unit": "iter/sec",
            "range": "stddev: 0.0009646892718494538",
            "extra": "mean: 924.4899094482072 usec\nrounds: 762"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 488.4152961819135,
            "unit": "iter/sec",
            "range": "stddev: 0.0014309726097643857",
            "extra": "mean: 2.047437923867854 msec\nrounds: 486"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 196.21595362535905,
            "unit": "iter/sec",
            "range": "stddev: 0.0019902839694274825",
            "extra": "mean: 5.0964255531908975 msec\nrounds: 188"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 944.524761764274,
            "unit": "iter/sec",
            "range": "stddev: 0.001066015204106699",
            "extra": "mean: 1.05873349273777 msec\nrounds: 895"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 445.0698707428255,
            "unit": "iter/sec",
            "range": "stddev: 0.0008692748578402276",
            "extra": "mean: 2.2468382286381043 msec\nrounds: 433"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 175.95642501208533,
            "unit": "iter/sec",
            "range": "stddev: 0.00284449773778905",
            "extra": "mean: 5.683225264046575 msec\nrounds: 178"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 974.7717649028356,
            "unit": "iter/sec",
            "range": "stddev: 0.0008880315782875284",
            "extra": "mean: 1.0258811713731564 msec\nrounds: 1027"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 440.0566608178942,
            "unit": "iter/sec",
            "range": "stddev: 0.0010629707270810636",
            "extra": "mean: 2.272434640896899 msec\nrounds: 401"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 173.6414300187164,
            "unit": "iter/sec",
            "range": "stddev: 0.0028892709215715623",
            "extra": "mean: 5.758994267049127 msec\nrounds: 176"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 948.1024722842369,
            "unit": "iter/sec",
            "range": "stddev: 0.0011721578518492112",
            "extra": "mean: 1.0547383107131107 msec\nrounds: 840"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 452.40842025055576,
            "unit": "iter/sec",
            "range": "stddev: 0.00018624807931548094",
            "extra": "mean: 2.2103921042101153 msec\nrounds: 451"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 175.38081155569955,
            "unit": "iter/sec",
            "range": "stddev: 0.002738694691358139",
            "extra": "mean: 5.701878051136785 msec\nrounds: 176"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1bada173e946bf7c4001e2f80be6873d1c6aeba8",
          "message": "Merge pull request #41 from Checho3388/docs/medium-post\n\nLink Medium article from README",
          "timestamp": "2026-12-17T09:27:13-03:00",
          "tree_id": "9e12d39a51791db227f88c58aa641cd70143c114",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/1bada173e946bf7c4001e2f80be6873d1c6aeba8"
        },
        "date": 1797510467847,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1006.4242858558399,
            "unit": "iter/sec",
            "range": "stddev: 0.0007556700296867847",
            "extra": "mean: 993.6167221457927 usec\nrounds: 727"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 435.3150690934283,
            "unit": "iter/sec",
            "range": "stddev: 0.0011370157230928483",
            "extra": "mean: 2.2971867297922044 msec\nrounds: 433"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 167.9494269487396,
            "unit": "iter/sec",
            "range": "stddev: 0.0020785239952642413",
            "extra": "mean: 5.9541733375798485 msec\nrounds: 157"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 920.2790034204754,
            "unit": "iter/sec",
            "range": "stddev: 0.0006296646975575255",
            "extra": "mean: 1.0866269862544067 msec\nrounds: 873"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 398.8577447767508,
            "unit": "iter/sec",
            "range": "stddev: 0.0007758291924242446",
            "extra": "mean: 2.5071595402007834 msec\nrounds: 398"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 152.20529876872115,
            "unit": "iter/sec",
            "range": "stddev: 0.002504301453413221",
            "extra": "mean: 6.570073500000279 msec\nrounds: 146"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 906.1684125763554,
            "unit": "iter/sec",
            "range": "stddev: 0.0007967470385044766",
            "extra": "mean: 1.1035476254980783 msec\nrounds: 1004"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 395.15800466289977,
            "unit": "iter/sec",
            "range": "stddev: 0.0008913582966319246",
            "extra": "mean: 2.5306332864320367 msec\nrounds: 398"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 155.3660379817428,
            "unit": "iter/sec",
            "range": "stddev: 0.0020824328096355933",
            "extra": "mean: 6.436413086092283 msec\nrounds: 151"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 898.8622655717718,
            "unit": "iter/sec",
            "range": "stddev: 0.000819110756589002",
            "extra": "mean: 1.1125174994011946 msec\nrounds: 835"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 395.21646128203713,
            "unit": "iter/sec",
            "range": "stddev: 0.0007196565292819869",
            "extra": "mean: 2.5302589794871246 msec\nrounds: 390"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 152.03353756794596,
            "unit": "iter/sec",
            "range": "stddev: 0.0022645222358351406",
            "extra": "mean: 6.577496097221876 msec\nrounds: 144"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1bada173e946bf7c4001e2f80be6873d1c6aeba8",
          "message": "Merge pull request #41 from Checho3388/docs/medium-post\n\nLink Medium article from README",
          "timestamp": "2026-12-17T09:27:13-03:00",
          "tree_id": "9e12d39a51791db227f88c58aa641cd70143c114",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/1bada173e946bf7c4001e2f80be6873d1c6aeba8"
        },
        "date": 1797511239007,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1326.0063974882048,
            "unit": "iter/sec",
            "range": "stddev: 0.0010170097672672828",
            "extra": "mean: 754.1441744883401 usec\nrounds: 831"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 572.8538423669044,
            "unit": "iter/sec",
            "range": "stddev: 0.0014121784819402074",
            "extra": "mean: 1.7456459676838738 msec\nrounds: 557"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 226.6981933325367,
            "unit": "iter/sec",
            "range": "stddev: 0.0020711050769250967",
            "extra": "mean: 4.411151166666469 msec\nrounds: 204"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 1183.6526738561142,
            "unit": "iter/sec",
            "range": "stddev: 0.0010609444204246687",
            "extra": "mean: 844.8424289383736 usec\nrounds: 1168"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 531.6290191201517,
            "unit": "iter/sec",
            "range": "stddev: 0.0007969280697568494",
            "extra": "mean: 1.8810109381444307 msec\nrounds: 485"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 207.78688246628397,
            "unit": "iter/sec",
            "range": "stddev: 0.002301387705442648",
            "extra": "mean: 4.812623338541415 msec\nrounds: 192"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 1199.5512476397917,
            "unit": "iter/sec",
            "range": "stddev: 0.0008963843764116866",
            "extra": "mean: 833.6450834989968 usec\nrounds: 1006"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 533.5686333108058,
            "unit": "iter/sec",
            "range": "stddev: 0.0008583367431617676",
            "extra": "mean: 1.8741731383177018 msec\nrounds: 535"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 205.2685905695502,
            "unit": "iter/sec",
            "range": "stddev: 0.0026939747486096855",
            "extra": "mean: 4.87166593401037 msec\nrounds: 197"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 1195.2606373010603,
            "unit": "iter/sec",
            "range": "stddev: 0.0009354596526151761",
            "extra": "mean: 836.6376075581594 usec\nrounds: 1032"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 533.663615047376,
            "unit": "iter/sec",
            "range": "stddev: 0.0008493846211417725",
            "extra": "mean: 1.8738395719768621 msec\nrounds: 521"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 205.62672318147833,
            "unit": "iter/sec",
            "range": "stddev: 0.00275105335061692",
            "extra": "mean: 4.863181130000491 msec\nrounds: 200"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ezequiel.grondona@gmail.com",
            "name": "Cheche",
            "username": "Checho3388"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a7822f1745d1e8fb1e26d8a9f5a5f5c2957174dd",
          "message": "Merge pull request #43 from Checho3388/docs/new-playground-link\n\nPoint README to the new in-browser playground",
          "timestamp": "2026-12-17T11:00:14-03:00",
          "tree_id": "37f2fe3a35919ef98460de5f034bc1aba1ca1839",
          "url": "https://github.com/Checho3388/graphql-complexity/commit/a7822f1745d1e8fb1e26d8a9f5a5f5c2957174dd"
        },
        "date": 1797516047224,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_simple_query",
            "value": 1112.1115954833651,
            "unit": "iter/sec",
            "range": "stddev: 0.0008719881677510656",
            "extra": "mean: 899.1903367083971 usec\nrounds: 790"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_complex_query",
            "value": 490.8193247683166,
            "unit": "iter/sec",
            "range": "stddev: 0.001331344933701079",
            "extra": "mean: 2.037409591547835 msec\nrounds: 497"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_without_extension_deep_query",
            "value": 191.62136302217715,
            "unit": "iter/sec",
            "range": "stddev: 0.002264394881432594",
            "extra": "mean: 5.218624814208558 msec\nrounds: 183"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_simple_query",
            "value": 950.1550596409456,
            "unit": "iter/sec",
            "range": "stddev: 0.0011617214864836152",
            "extra": "mean: 1.052459795749433 msec\nrounds: 847"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_complex_query",
            "value": 448.99334867907646,
            "unit": "iter/sec",
            "range": "stddev: 0.0010855840383600874",
            "extra": "mean: 2.2272044851933037 msec\nrounds: 439"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_simple_estimator_deep_query",
            "value": 174.72448872543583,
            "unit": "iter/sec",
            "range": "stddev: 0.002897848112577907",
            "extra": "mean: 5.723296186440197 msec\nrounds: 177"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_simple_query",
            "value": 954.7843803588426,
            "unit": "iter/sec",
            "range": "stddev: 0.0009824689743735313",
            "extra": "mean: 1.0473568908030981 msec\nrounds: 870"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_complex_query",
            "value": 460.8179888166222,
            "unit": "iter/sec",
            "range": "stddev: 0.00009495755246036472",
            "extra": "mean: 2.1700541738138175 msec\nrounds: 443"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_directives_estimator_deep_query",
            "value": 176.46697225003706,
            "unit": "iter/sec",
            "range": "stddev: 0.0025874196857442197",
            "extra": "mean: 5.66678278235031 msec\nrounds: 170"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_simple_query",
            "value": 963.2653399624414,
            "unit": "iter/sec",
            "range": "stddev: 0.001051438445262527",
            "extra": "mean: 1.0381355567501171 msec\nrounds: 837"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_complex_query",
            "value": 458.5491453668669,
            "unit": "iter/sec",
            "range": "stddev: 0.00007689997107128096",
            "extra": "mean: 2.180791328702488 msec\nrounds: 432"
          },
          {
            "name": "tests/benchmarks/test_benchmark_strawberry_extension.py::test_arguments_estimator_deep_query",
            "value": 174.19434368090722,
            "unit": "iter/sec",
            "range": "stddev: 0.002886028579496052",
            "extra": "mean: 5.740714531074674 msec\nrounds: 177"
          }
        ]
      }
    ]
  }
}