/*! KITA_LOCK_V1 — Lock screen & lisensi token 1 perangkat
 *  Pasang di <head> index.html SEBELUM script lain:
 *    <script src="kita-lock.js"></script>
 *  Opsional (override konfigurasi tanpa edit file ini):
 *    <script>window.KITA_LOCK_CONFIG={APP_NAME:'Cash GO',API_URL:'https://script.google.com/macros/s/XXX/exec'}</script>
 */
(function () {
  'use strict';
  var MARK = 'KITA_LOCK_V1';
  var C = {
    API_URL: 'https://script.google.com/macros/s/AKfycbxADmzQHcZLcM6RfvWCUQmpZnYnhaqfn7cOjCiVm713n70vBpnfUkWwLkhxEDaACMYwHQ/exec',
    APP_NAME: 'Nama Aplikasi Anda',   // HARUS sama persis dengan "Nama Aplikasi" saat upload di web token
    PLATFORM: 'auto',                 // 'auto' | 'Windows' | 'Android'
    RECHECK_HOURS: 12,                // verifikasi ulang ke server tiap N jam
    OFFLINE_GRACE_DAYS: 3             // batas pakai offline sejak verifikasi sukses terakhir
  };
  var o = window.KITA_LOCK_CONFIG || {};
  for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) C[k] = o[k];

  var LOGO = 'data:image/svg+xml;base64,PHN2ZyBpZD0iTGF5ZXJfMSIgZGF0YS1uYW1lPSJMYXllciAxIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5Ni45MyA0OC4zMyI+PGRlZnM+PHN0eWxlPi5jbHMtMXtmaWxsOiNlZDFjMjQ7fS5jbHMtMntmaWxsOiMxMjI4NGM7fS5jbHMtM3tmaWxsOiM0NTg5Yzg7fS5jbHMtNHtmaWxsOiMxODM0NWQ7fS5jbHMtNXtmaWxsOiMxMjI4NGU7fS5jbHMtNntmaWxsOiMxMzJiNTA7fS5jbHMtN3tmaWxsOiNmNjhiMWY7fTwvc3R5bGU+PC9kZWZzPjx0aXRsZT5LSVRBIENvbG91cjwvdGl0bGU+PHBhdGggY2xhc3M9ImNscy0xIiBkPSJNOTYuNTgsNDIuMDVsLjM3LjY0YTIuNTQsMi41NCwwLDAsMC0uMzctLjY0WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtMSIgZD0iTTk2LjU4LDQyLjA1bC4zNy42NGEyLjU0LDIuNTQsMCwwLDAtLjM3LS42NFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTIiIGQ9Ik05LjMzLDMxLjczSDMuNDVBMS44NCwxLjg0LDAsMCwwLDEuNiwzMy41N1Y0N2w0Ljg5LTQsNC4xMy0zLjQyVjMzQTEuMjgsMS4yOCwwLDAsMCw5LjMzLDMxLjczWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtMyIgZD0iTTcuMzEsNTIuOTFsMTIuNDYsOS43MWEzLjcxLDMuNzEsMCwwLDAsMi4zMS43OUgzMy42N2EuNDcuNDcsMCwwLDAsLjI4LS44NEw5Ljg3LDQzLjkybC02LDQuNTRaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy00IiBkPSJNMS42LDQ5Ljc2aDlWNjIuMzhjMCwuNTYtLjQ4LDEuMTYtMSwxLTIuODEtLjgtNy42Ni0xLjExLTgtNC0uMTUtMy42MSwwLC4wNiwwLTEuMDdWNDkuNzZaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy0zIiBkPSJNMS41NSw1OS40OVY0OC4yNXMtLjE0LTEuMTIuNS0xLjQ0UzI0LjIyLDMyLDI0LjIyLDMyYTQuMTEsNC4xMSwwLDAsMSwxLjkyLS4zN2g2LjY0YS43Ni43NiwwLDAsMSwuNzYuODFsLS4yMiwzLjA3YTEuNDYsMS40NiwwLDAsMS0uNjgsMS4xNUw2LjI3LDUzLjUzUzIuMTQsNTUuNzMsMS41NSw1OS40OVoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cmVjdCBjbGFzcz0iY2xzLTMiIHg9IjMwLjg5IiB5PSIyLjQ5IiB3aWR0aD0iMi44NCIgaGVpZ2h0PSIyLjg0IiByeD0iMC43MiIvPjxyZWN0IGNsYXNzPSJjbHMtMyIgeD0iMzUuMzIiIHdpZHRoPSI0LjA5IiBoZWlnaHQ9IjQuMDkiIHJ4PSIwLjcyIi8+PHJlY3QgY2xhc3M9ImNscy0zIiB4PSIzMy43MyIgeT0iNS43OSIgd2lkdGg9IjIuOTgiIGhlaWdodD0iMi44NCIgcng9IjAuNzIiLz48cmVjdCBjbGFzcz0iY2xzLTUiIHg9IjMzLjUzIiB5PSIxMS4yMiIgd2lkdGg9IjcuNjciIGhlaWdodD0iMjYuOTIiIHJ4PSIwLjc1Ii8+PHBhdGggY2xhc3M9ImNscy01IiBkPSJNOTcuNDYsNjMuMzVsLS4xMS4wNmgtOEw4Ny40Nyw2MCw3OS43Miw0NS43OCw3MS43Nyw2MGwtMS45MywzLjQ1aC04YS42Ny42NywwLDAsMS0uMDYtLjcyTDY2LDU1LjEzbDkuNTItMTcsLjMzLS41OGEyLDIsMCwwLDEsMS43OS0xLjEySDgyLjNhMiwyLDAsMCwxLDEuNTcuNzdsMCwwLC4zLjU0djBsOS40NywxNy4zMiw0LDcuMzZBLjY0LjY0LDAsMCwxLDk3LjQ2LDYzLjM1WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtMyIgZD0iTTc4LjY3LDUzLjUzbC00LjgxLDguNzlhLjcuNywwLDAsMCwuNjIsMUg4NWEuNy43LDAsMCwwLC42Mi0xbC00LjgxLTguNzlBMS4yMiwxLjIyLDAsMCwwLDc4LjY3LDUzLjUzWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNSIgZD0iTTcxLjM1LDM3LjM5bC0zLDUuMzhhMSwxLDAsMCwxLS44Ny40Mkg2MC4wOVY2Mi44MmEuNi42LDAsMCwxLS42LjZINTNhLjU5LjU5LDAsMCwxLS41OS0uNlY0My4xOUg0NC40OGEuNTkuNTksMCwwLDEtLjU5LS42di01LjVhLjU5LjU5LDAsMCwxLC41OS0uNkg3MUM3MS4zMiwzNi40OSw3MS43LDM2Ljc4LDcxLjM1LDM3LjM5WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNSIgZD0iTTIuMjQsNjguMThIMy41NWMxLjYsMCwyLjQ3Ljk1LDIuNDcsMi42NFM1LjE1LDczLjUsMy41OSw3My41SDIuMjRabTEuMjcsNC43NmMxLjIsMCwxLjgtLjc4LDEuOC0yLjEycy0uNi0yLjA4LTEuOC0yLjA4SDIuOTJ2NC4yWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNSIgZD0iTTEwLDcyLjkzaDEuMzJWNjguNzZIMTB2LS41OGgzLjMzdi41OEgxMnY0LjE3aDEuMzN2LjU3SDEwWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNSIgZD0iTTE3LjM5LDcwLjg0YzAtMS43MiwxLTIuNzYsMi4zNi0yLjc2YTEuOTQsMS45NCwwLDAsMSwxLjQ3LjY1bC0uMzkuNDNhMS4zNiwxLjM2LDAsMCwwLTEuMDgtLjQ4Yy0xLDAtMS42NC44Mi0xLjY0LDIuMTRTMTguNyw3MywxOS43NCw3M2ExLjI4LDEuMjgsMCwwLDAsLjkxLS4zMVY3MS4zaC0xdi0uNTZoMS42OVY3M2EyLjI0LDIuMjQsMCwwLDEtMS41OS42MkMxOC4zNiw3My42LDE3LjM5LDcyLjU4LDE3LjM5LDcwLjg0WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNSIgZD0iTTI1LjQ1LDcyLjkzaDEuMzJWNjguNzZIMjUuNDV2LS41OGgzLjMzdi41OEgyNy40NXY0LjE3aDEuMzN2LjU3SDI1LjQ1WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNSIgZD0iTTM0LjQ5LDY4Ljc2SDMyLjcydi0uNThoNC4yMXYuNThIMzUuMTdWNzMuNWgtLjY4WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNSIgZD0iTTQyLjE1LDY4LjE4aC43OGwxLjc5LDUuMzJINDRsLS45MS0zYy0uMTktLjU5LS4zNy0xLjE3LS41My0xLjc5aDBjLS4xNy42Mi0uMzQsMS4yLS41MywxLjc5bC0uOTMsM2gtLjdabS0uODQsMy4xNmgyLjQ0di41NUg0MS4zMVoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTUiIGQ9Ik00OC45MSw2OC4xOGguNjd2NC43NWgyLjYzdi41N2gtMy4zWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNSIgZD0iTTYzLjMzLDY4LjE3aC43NmwuMzksMy4zNGMwLC40NS4wOC43MS4xMSwxLjI0aDBjLjEtLjUzLjE2LS43OS4yNi0xLjIzbC41Mi0ySDY2bC41LDJhMTEsMTEsMCwwLDEsLjI2LDEuMjNoMGMwLS41MywwLS43OS4wOS0xLjIzbC4zOC0zLjM1SDY4bC0uNzgsNS4zM2gtLjg0bC0uNTItMi4xNGE3Ljc5LDcuNzksMCwwLDEtLjItMWgwYy0uMDYuMzMtLjExLjY0LS4xOSwxTDY1LDczLjVoLS44M1oiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTUiIGQ9Ik03MS4zNSw3MC44MmMwLTEuNzIuODUtMi43NCwyLjA1LTIuNzRzMiwxLDIsMi43NC0uODQsMi43OC0yLDIuNzhTNzEuMzUsNzIuNTYsNzEuMzUsNzAuODJabTMuMzksMGMwLTEuMzQtLjU0LTIuMTQtMS4zNC0yLjE0cy0xLjM0LjgtMS4zNCwyLjE0UzcyLjYsNzMsNzMuNCw3Myw3NC43NCw3Mi4xOCw3NC43NCw3MC44MloiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTUiIGQ9Ik03OS40OCw2OC4xOGgxLjY3YzEuMDgsMCwxLjg2LjM5LDEuODYsMS41cy0uNzgsMS41OC0xLjg2LDEuNThoLTFWNzMuNWgtLjY5Wm0xLjU3LDIuNTJjLjgzLDAsMS4yOC0uMzQsMS4yOC0xcy0uNDUtMS0xLjI4LTFoLS44OHYyWm0uNDksMCwxLjYzLDIuNzlIODIuNEw4MSw3MS4wN1oiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTUiIGQ9Ik04Ny4xOCw2OC4xOGguNjl2Mi42NmgwbDIuMjMtMi42NmguNzhsLTMsMy42M1Y3My41aC0uNjlabTEuNTEsMi4zNUw4OS4xLDcwbDIsMy41aC0uNzdaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy01IiBkPSJNOTQuNjUsNzIuODFsLjQxLS40N2EyLjIzLDIuMjMsMCwwLDAsMS41Ni42NmMuNzMsMCwxLjE1LS4zNSwxLjE1LS44NHMtLjQxLS43My0xLTFsLS43Ny0uMzRhMS41NCwxLjU0LDAsMCwxLTEuMTUtMS4zOGMwLS44MS43My0xLjQxLDEuNzUtMS40MWEyLjMzLDIuMzMsMCwwLDEsMS42NC42NmwtLjM2LjQ0YTEuODYsMS44NiwwLDAsMC0xLjMxLS41Yy0uNjEsMC0xLC4yOS0xLC43N3MuNS43LDEsLjg4bC43NS4zM2MuNjYuMjYsMS4xOC42NCwxLjE4LDEuNDJzLS43MiwxLjUyLTEuODksMS41MkEyLjcsMi43LDAsMCwxLDk0LjY1LDcyLjgxWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNiIgZD0iTTM5LjQ5LDMyLjYzYTMuNTQsMy41NCwwLDAsMSwuNi0uMDUsMS4zNCwxLjM0LDAsMCwxLC45LjI3LDEsMSwwLDAsMSwuMzEuNzksMS4xOSwxLjE5LDAsMCwxLS4zMi44NiwxLjM5LDEuMzksMCwwLDEtMSwuMzEsNCw0LDAsMCwxLS41MiwwWm0uMjgsMS45NC4yOSwwYS44NS44NSwwLDAsMCwuOTQtLjk0Ljc5Ljc5LDAsMCwwLS44OS0uODUsMi4zNiwyLjM2LDAsMCwwLS4zNCwwWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNiIgZD0iTTQxLjgzLDM0LjA2YS41MS41MSwwLDAsMCwuNTQuNTUsMSwxLDAsMCwwLC40NC0uMDlsMCwuMjFhMS4yMywxLjIzLDAsMCwxLS41My4xLjc0Ljc0LDAsMCwxLS43OC0uOC43Ny43NywwLDAsMSwuNzUtLjg1LjY2LjY2LDAsMCwxLC42NS43NC41Ny41NywwLDAsMSwwLC4xNFptLjg0LS4yMWEuNC40LDAsMCwwLS40LS40Ni40Ny40NywwLDAsMC0uNDQuNDZaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNNDMuMjcsMzQuNWEuNzQuNzQsMCwwLDAsLjM4LjEyYy4yLDAsLjMtLjExLjMtLjI0cy0uMDgtLjIxLS4yOS0uMjktLjQyLS4yNS0uNDItLjQ0YS40OS40OSwwLDAsMSwuNTUtLjQ3LjY2LjY2LDAsMCwxLC4zOC4xbC0uMDcuMjFhLjU3LjU3LDAsMCwwLS4zMi0uMWMtLjE3LDAtLjI2LjEtLjI2LjIycy4wOS4xOS4zLjI3LjQxLjI0LjQxLjQ3LS4yMi40OC0uNTkuNDhhLjg0Ljg0LDAsMCwxLS40NC0uMTFaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNNDQuOTIsMzIuNzdhLjE4LjE4LDAsMCwxLS4zNiwwLC4xOC4xOCwwLDAsMSwuMTgtLjE4QS4xNy4xNywwLDAsMSw0NC45MiwzMi43N1ptLS4zMiwyVjMzLjIxaC4yOVYzNC44WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNiIgZD0iTTQ2LjcyLDM0LjU2YS45NC45NCwwLDAsMS0uMjMuNzMuODguODgsMCwwLDEtLjU4LjE5LDEsMSwwLDAsMS0uNTItLjEzbC4wNy0uMjJhLjk0Ljk0LDAsMCwwLC40Ni4xMmMuMywwLC41MS0uMTUuNTEtLjU1di0uMThoMGEuNTcuNTcsMCwwLDEtLjUxLjI3LjcuNywwLDAsMS0uNjctLjc3Ljc2Ljc2LDAsMCwxLC43Mi0uODQuNTMuNTMsMCwwLDEsLjQ5LjI3aDB2LS4yNGguMjZjMCwuMTIsMCwuMjUsMCwuNDRabS0uMjktLjcyYS4yNy4yNywwLDAsMCwwLS4xMy40MS40MSwwLDAsMC0uNC0uMzFjLS4yNywwLS40Ny4yNC0uNDcuNnMuMTYuNTcuNDcuNTdhLjQyLjQyLDAsMCwwLC40LS4yOS44OC44OCwwLDAsMCwwLS4xNloiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTYiIGQ9Ik00Ny4xNywzMy42NGMwLS4xNiwwLS4yOSwwLS40M2guMjVsMCwuMjdoMGEuNTcuNTcsMCwwLDEsLjUyLS4zYy4yMiwwLC41Ni4xMy41Ni42N3YuOTVoLS4yOXYtLjkyYzAtLjI1LS4xLS40Ni0uMzctLjQ2YS40MS40MSwwLDAsMC0uMzguMjkuNTkuNTksMCwwLDAsMCwuMTR2Ljk1aC0uMjlaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNNDkuMTUsMzQuMDZhLjUuNSwwLDAsMCwuNTQuNTUuOTIuOTIsMCwwLDAsLjQzLS4wOWwuMDYuMjFhMS4yMywxLjIzLDAsMCwxLS41My4xLjc0Ljc0LDAsMCwxLS43OC0uOC43Ni43NiwwLDAsMSwuNzQtLjg1LjY3LjY3LDAsMCwxLC42Ni43NGMwLC4wNiwwLC4xLDAsLjE0Wm0uODQtLjIxYS40MS40MSwwLDAsMC0uNC0uNDYuNDYuNDYsMCwwLDAtLjQ0LjQ2WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNiIgZD0iTTUyLDMyLjQ4djEuOTFjMCwuMTQsMCwuMywwLC40MWgtLjI2di0uMjhoMGEuNTcuNTcsMCwwLDEtLjUzLjMxLjcyLjcyLDAsMCwxLS42OC0uOC43NS43NSwwLDAsMSwuNzEtLjg1LjUzLjUzLDAsMCwxLC40Ny4yNGgwdi0uOTRabS0uMjgsMS4zOGEuNDUuNDUsMCwwLDAsMC0uMTIuNDMuNDMsMCwwLDAtLjQyLS4zM2MtLjMsMC0uNDcuMjYtLjQ3LjYxcy4xNi41OC40Ni41OGEuNDUuNDUsMCwwLDAsLjQzLS4zNC41My41MywwLDAsMCwwLS4xM1oiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTYiIGQ9Ik01My41LDMyLjg0di4zN2guNDJ2LjIySDUzLjV2Ljg2YzAsLjE5LjA2LjMuMjIuM2EuNDIuNDIsMCwwLDAsLjE3LDB2LjIyYS44My44MywwLDAsMS0uMjYsMCwuNC40LDAsMCwxLS4zMS0uMTIuNjEuNjEsMCwwLDEtLjExLS40MXYtLjg3SDUzdi0uMjJoLjI0di0uMjlaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNNTUuNjUsMzRhLjc3Ljc3LDAsMCwxLS43OS44NEEuNzUuNzUsMCwwLDEsNTQuMSwzNGEuNzguNzgsMCwwLDEsLjc5LS44NEEuNzUuNzUsMCwwLDEsNTUuNjUsMzRaTTU0LjQsMzRjMCwuMzQuMTkuNjEuNDcuNjFzLjQ5LS4yNi40OS0uNjItLjE0LS42LS40OC0uNlM1NC40LDMzLjcxLDU0LjQsMzRaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNNTcuODMsMzQuNzRhMSwxLDAsMCwxLS40NS4wOS43NS43NSwwLDAsMS0uNzktLjgxLjgxLjgxLDAsMCwxLC44NS0uODQuODEuODEsMCwwLDEsLjQuMDlsLS4wNy4yMmEuNjMuNjMsMCwwLDAtLjMzLS4wOC42LjYsMCwwLDAsMCwxLjE5Ljc1Ljc1LDAsMCwwLC4zNS0uMDhaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNNTguMTcsMzMuNzFjMC0uMTksMC0uMzUsMC0uNWguMjV2LjMyaDBhLjQ4LjQ4LDAsMCwxLC40NC0uMzVINTl2LjI3aC0uMWEuNC40LDAsMCwwLS4zOC4zNy41Ny41NywwLDAsMCwwLC4xM3YuODVoLS4yOVoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTYiIGQ9Ik01OS4zNywzNC4wNmEuNS41LDAsMCwwLC41NC41NS45Mi45MiwwLDAsMCwuNDMtLjA5bC4wNi4yMWExLjIzLDEuMjMsMCwwLDEtLjUzLjEuNzQuNzQsMCwwLDEtLjc4LS44Ljc2Ljc2LDAsMCwxLC43NC0uODUuNjcuNjcsMCwwLDEsLjY2Ljc0YzAsLjA2LDAsLjEsMCwuMTRabS44NC0uMjFhLjQxLjQxLDAsMCwwLS40LS40Ni40Ny40NywwLDAsMC0uNDQuNDZaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNNjIsMzQuNDJjMCwuMTMsMCwuMjcsMCwuMzhoLS4yNWwwLS4yaDBhLjU3LjU3LDAsMCwxLS40OC4yMy40NC40NCwwLDAsMS0uNDgtLjQ1YzAtLjM4LjM0LS41OSwxLS41OXYwYS4zMy4zMywwLDAsMC0uMzYtLjM3LjgzLjgzLDAsMCwwLS40Mi4xMmwtLjA2LS4xOWExLDEsMCwwLDEsLjUyLS4xNGMuNDgsMCwuNi4zMy42LjY1Wk02MS42NywzNGMtLjMxLDAtLjY3LDAtLjY3LjM1YS4yNi4yNiwwLDAsMCwuMjcuMjguMzkuMzksMCwwLDAsLjM5LS4yNy4yOC4yOCwwLDAsMCwwLS4wOVoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTYiIGQ9Ik02Mi43NSwzMi44NHYuMzdoLjQxdi4yMmgtLjQxdi44NmMwLC4xOSwwLC4zLjIxLjNhLjM5LjM5LDAsMCwwLC4xNywwdi4yMmEuNzIuNzIsMCwwLDEtLjI1LDAsLjQuNCwwLDAsMS0uMzEtLjEyLjYxLjYxLDAsMCwxLS4xMS0uNDF2LS44N2gtLjI1di0uMjJoLjI1di0uMjlaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNNjMuNjMsMzQuMDZhLjUuNSwwLDAsMCwuNTQuNTUsMSwxLDAsMCwwLC40NC0uMDlsMCwuMjFhMS4yMywxLjIzLDAsMCwxLS41My4xLjc0Ljc0LDAsMCwxLS43OC0uOC43Ni43NiwwLDAsMSwuNzQtLjg1LjY3LjY3LDAsMCwxLC42Ni43NGMwLC4wNiwwLC4xLDAsLjE0Wm0uODQtLjIxYS40MS40MSwwLDAsMC0uNC0uNDYuNDcuNDcsMCwwLDAtLjQ0LjQ2WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNiIgZD0iTTY0Ljg4LDM1LjJhNC42OCw0LjY4LDAsMCwwLC4xOS0uNzhsLjMyLDBhMy45NCwzLjk0LDAsMCwxLS4zMS44WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNyIgZD0iTTY2LjQ0LDMyLjYzYTIuNTQsMi41NCwwLDAsMSwuNTItLjA1Ljg4Ljg4LDAsMCwxLC42LjE2LjQ0LjQ0LDAsMCwxLC4xOS4zOS41Mi41MiwwLDAsMS0uMzcuNDhoMGEuNTcuNTcsMCwwLDEsLjQ1LjU1LjYuNiwwLDAsMS0uMTkuNDQsMS4xLDEuMSwwLDAsMS0uNzYuMmwtLjQ0LDBabS4yOS45SDY3Yy4zLDAsLjQ4LS4xNi40OC0uMzdzLS4xOS0uMzYtLjQ4LS4zNmExLjE0LDEuMTQsMCwwLDAtLjI1LDBabTAsMUg2N2MuMywwLC41Ny0uMS41Ny0uNDJzLS4yNi0uNDMtLjU3LS40M2gtLjIzWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNyIgZD0iTTY5LjUzLDM0LjM2YzAsLjE3LDAsLjMxLDAsLjQ0aC0uMjZ2LS4yNmgwYS41OC41OCwwLDAsMS0uNTIuMjljLS4yNSwwLS41NS0uMTQtLjU1LS42OXYtLjkzaC4yOXYuODhjMCwuMy4xLjUuMzUuNWEuNC40LDAsMCwwLC4zOC0uMjYuMzMuMzMsMCwwLDAsMC0uMTV2LTFoLjI5WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNyIgZD0iTTcwLjMyLDMyLjc3YS4xNy4xNywwLDAsMS0uMTguMTguMTcuMTcsMCwwLDEtLjE3LS4xOC4xNy4xNywwLDAsMSwuMTgtLjE4QS4xNy4xNywwLDAsMSw3MC4zMiwzMi43N1ptLS4zMiwyVjMzLjIxaC4yOVYzNC44WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNyIgZD0iTTcwLjc3LDMyLjQ4aC4yOFYzNC44aC0uMjhaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy03IiBkPSJNNzIuOSwzMi40OHYxLjkxYzAsLjE0LDAsLjMsMCwuNDFoLS4yNXYtLjI4aDBhLjU4LjU4LDAsMCwxLS41NC4zMS43Mi43MiwwLDAsMS0uNjgtLjguNzYuNzYsMCwwLDEsLjcxLS44NS41NC41NCwwLDAsMSwuNDguMjRoMHYtLjk0Wm0tLjI4LDEuMzhhLjQzLjQzLDAsMCwwLDAtLjEyLjQyLjQyLDAsMCwwLS40MS0uMzNjLS4zLDAtLjQ3LjI2LS40Ny42MXMuMTUuNTguNDYuNThhLjQzLjQzLDAsMCwwLC40Mi0uMzQuNTEuNTEsMCwwLDAsMC0uMTNaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy03IiBkPSJNNzQuNDIsMzIuODR2LjM3aC40MXYuMjJoLS40MXYuODZjMCwuMTkuMDYuMy4yMi4zYS4zNy4zNywwLDAsMCwuMTYsMGwwLC4yMmEuODMuODMsMCwwLDEtLjI2LDAsLjQuNCwwLDAsMS0uMzEtLjEyLjYxLjYxLDAsMCwxLS4xMS0uNDF2LS44N2gtLjI1di0uMjJoLjI1di0uMjlaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy03IiBkPSJNNzYuNTcsMzRhLjc3Ljc3LDAsMCwxLS43OS44NEEuNzUuNzUsMCwwLDEsNzUsMzRhLjc4Ljc4LDAsMCwxLC43OS0uODRBLjc1Ljc1LDAsMCwxLDc2LjU3LDM0Wm0tMS4yNSwwYzAsLjM0LjE5LjYxLjQ3LjYxcy40OC0uMjYuNDgtLjYyLS4xMy0uNi0uNDctLjZTNzUuMzIsMzMuNzEsNzUuMzIsMzRaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy03IiBkPSJNNzcuNzQsMzMuMjEsNzgsMzRjMCwuMTcuMDguMzQuMTEuNWgwYzAtLjE2LjA5LS4zMy4xNC0uNWwuMjYtLjgxaC4yNEw3OSwzNGMuMDYuMTguMS4zNS4xNC41MWgwYTMuNzIsMy43MiwwLDAsMSwuMTItLjUxbC4yMy0uOGguMjhsLS41MSwxLjU5SDc5TDc4LjczLDM0YTQuNDIsNC40MiwwLDAsMS0uMTQtLjUyaDBjMCwuMTktLjA5LjM1LS4xNC41MmwtLjI2Ljc2aC0uMjZsLS40OC0xLjU5WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNyIgZD0iTTgxLjQzLDM0YS43Ny43NywwLDAsMS0uNzkuODQuNzUuNzUsMCwwLDEtLjc2LS44MS43OC43OCwwLDAsMSwuNzktLjg0QS43NS43NSwwLDAsMSw4MS40MywzNFptLTEuMjYsMGMwLC4zNC4yLjYxLjQ4LjYxcy40OC0uMjYuNDgtLjYyLS4xMy0uNi0uNDctLjZTODAuMTcsMzMuNzEsODAuMTcsMzRaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy03IiBkPSJNODEuNzksMzMuNzFjMC0uMTksMC0uMzUsMC0uNUg4MnYuMzJoMGEuNDguNDgsMCwwLDEsLjQ0LS4zNWguMDh2LjI3aC0uMWEuMzkuMzksMCwwLDAtLjM4LjM3LjU3LjU3LDAsMCwwLDAsLjEzdi44NWgtLjI5WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNyIgZD0iTTgzLjE1LDMzLjk0aDBsLjE0LS4xOC40Ni0uNTVoLjM1bC0uNjEuNjUuNy45NGgtLjM2TDgzLjMsMzRsLS4xNS4xNnYuNmgtLjI4VjMyLjQ4aC4yOFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTYiIGQ9Ik01Mi40Nyw2NGguMjlWNjVoMGwuMTctLjI0LjY5LS44NUg1NGwtLjgxLDEsLjg4LDEuMjloLS4zNUw1Myw2NS4xbC0uMjEuMjR2Ljg2aC0uMjlaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNNTQuMyw2NS4wOWMwLS4xOSwwLS4zNSwwLS41aC4yNnYuMzJoMGEuNDkuNDksMCwwLDEsLjQ1LS4zNmguMDh2LjI4SDU1YS40LjQsMCwwLDAtLjM5LjM3LjYxLjYxLDAsMCwwLDAsLjE0di44NmgtLjNaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNNTUuNTMsNjUuNDVhLjUxLjUxLDAsMCwwLC41NS41NiwxLjIxLDEuMjEsMCwwLDAsLjQ1LS4wOGwwLC4yMWExLjQyLDEuNDIsMCwwLDEtLjU0LjEuNzUuNzUsMCwwLDEtLjc5LS44Mi43OC43OCwwLDAsMSwuNzYtLjg3LjY3LjY3LDAsMCwxLC42Ni43Ni41Ny41NywwLDAsMSwwLC4xNFptLjg2LS4yMWEuNDIuNDIsMCwwLDAtLjQxLS40OC40OC40OCwwLDAsMC0uNDUuNDhaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNNTguMTgsNjUuODJhMi4yNCwyLjI0LDAsMCwwLDAsLjM4aC0uMjZsMC0uMmgwYS41OS41OSwwLDAsMS0uNDkuMjQuNDYuNDYsMCwwLDEtLjUtLjQ2YzAtLjQuMzUtLjYxLDEtLjYxdjBhLjMzLjMzLDAsMCwwLS4zNy0uMzcuOC44LDAsMCwwLS40My4xMmwtLjA2LS4yYTEuMDcsMS4wNywwLDAsMSwuNTMtLjE0Yy41LDAsLjYyLjM0LjYyLjY2Wm0tLjI5LS40NGMtLjMyLDAtLjY4LjA1LS42OC4zNmEuMjUuMjUsMCwwLDAsLjI3LjI4LjQuNCwwLDAsMCwuNC0uMjcuMjguMjgsMCwwLDAsMC0uMDlaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNNTguNjEsNjUuOTFBLjkuOSwwLDAsMCw1OSw2NmMuMjEsMCwuMzEtLjEuMzEtLjI0cy0uMDgtLjIyLS4yOS0uMy0uNDMtLjI2LS40My0uNDVhLjUuNSwwLDAsMSwuNTUtLjQ4Ljg0Ljg0LDAsMCwxLC40LjFsLS4wNy4yMmEuNjEuNjEsMCwwLDAtLjMzLS4xYy0uMTgsMC0uMjcuMS0uMjcuMjJzLjA5LjE5LjMuMjguNDMuMjQuNDMuNDgtLjIzLjQ5LS42LjQ5YTEsMSwwLDAsMS0uNDYtLjExWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNiIgZD0iTTYwLjMxLDY0LjEzYS4xOC4xOCwwLDAsMS0uMTkuMTguMTguMTgsMCwwLDEsMC0uMzZBLjE4LjE4LDAsMCwxLDYwLjMxLDY0LjEzWk02MCw2Ni4yVjY0LjU5aC4yOVY2Ni4yWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNiIgZD0iTTYxLjc3LDY0VjY2LjJoLS4yOVY2NFoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTYiIGQ9Ik02Mi4zLDY1YzAtLjE3LDAtLjMsMC0uNDNoLjI2bDAsLjI2aDBhLjU5LjU5LDAsMCwxLC41My0uM2MuMjIsMCwuNTcuMTQuNTcuNjl2MWgtLjI5di0uOTNjMC0uMjYtLjEtLjQ4LS4zOC0uNDhhLjQyLjQyLDAsMCwwLS4zOS4zLjU5LjU5LDAsMCwwLDAsLjE0djFoLS4zWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNiIgZD0iTTY1LjYzLDY1LjM4YS43OS43OSwwLDAsMS0uODEuODYuNzguNzgsMCwwLDEtLjc4LS44My44LjgsMCwwLDEsLjgxLS44NkEuNzcuNzcsMCwwLDEsNjUuNjMsNjUuMzhabS0xLjI4LDBjMCwuMzUuMi42Mi40OC42MnMuNS0uMjYuNS0uNjMtLjE0LS42Mi0uNDktLjYyUzY0LjM1LDY1LjA5LDY0LjM1LDY1LjRaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNNjYuMDksNjQuNTlsLjMyLjljMCwuMTUuMDkuMjkuMTMuNDJoMGMwLS4xMy4wOC0uMjcuMTMtLjQybC4zMi0uOWguMzFsLS42NCwxLjYxaC0uMjhsLS42Mi0xLjYxWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNiIgZD0iTTY4LjcxLDY1LjgyYTIuMjQsMi4yNCwwLDAsMCwwLC4zOGgtLjI2bDAtLjJoMGEuNTkuNTksMCwwLDEtLjQ5LjI0LjQ1LjQ1LDAsMCwxLS40OS0uNDZjMC0uNC4zNC0uNjEsMS0uNjF2MGEuMzMuMzMsMCwwLDAtLjM3LS4zNy43NC43NCwwLDAsMC0uNDIuMTJsLS4wNy0uMmExLjA3LDEuMDcsMCwwLDEsLjUzLS4xNGMuNSwwLC42Mi4zNC42Mi42NlptLS4yOS0uNDRjLS4zMiwwLS42OC4wNS0uNjguMzZBLjI1LjI1LDAsMCwwLDY4LDY2YS40LjQsMCwwLDAsLjQtLjI3LjI4LjI4LDAsMCwwLDAtLjA5WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNiIgZD0iTTY5LjE0LDY1LjkxYS45LjksMCwwLDAsLjQuMTFjLjIxLDAsLjMxLS4xLjMxLS4yNHMtLjA5LS4yMi0uMy0uMy0uNDMtLjI2LS40My0uNDVhLjUuNSwwLDAsMSwuNTYtLjQ4LjgyLjgyLDAsMCwxLC4zOS4xbC0uMDcuMjJhLjYxLjYxLDAsMCwwLS4zMy0uMWMtLjE3LDAtLjI3LjEtLjI3LjIycy4xLjE5LjMxLjI4LjQyLjI0LjQyLjQ4LS4yMi40OS0uNi40OWExLDEsMCwwLDEtLjQ2LS4xMVoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTYiIGQ9Ik03MC44NCw2NC4xM2EuMTguMTgsMCwwLDEtLjE5LjE4LjE3LjE3LDAsMCwxLS4xOC0uMTguMTguMTgsMCwwLDEsLjE5LS4xOEEuMTguMTgsMCwwLDEsNzAuODQsNjQuMTNabS0uMzMsMi4wN1Y2NC41OWguMjlWNjYuMloiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTYiIGQ9Ik03Mi4zLDY0LjJoLS42OFY2NGgxLjY3di4yNUg3Mi42djJoLS4zWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNiIgZD0iTTczLjQ1LDY1LjQ1QS41Mi41MiwwLDAsMCw3NCw2NmExLjIxLDEuMjEsMCwwLDAsLjQ1LS4wOGwuMDUuMjFhMS40MiwxLjQyLDAsMCwxLS41NC4xLjc2Ljc2LDAsMCwxLS44LS44Mi43OC43OCwwLDAsMSwuNzYtLjg3LjY4LjY4LDAsMCwxLC42Ny43Ni41Ny41NywwLDAsMSwwLC4xNFptLjg3LS4yMWEuNDIuNDIsMCwwLDAtLjQxLS40OC40OC40OCwwLDAsMC0uNDUuNDhaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNNzUuMjYsNjUuMzNoMGwuMTUtLjE5LjQ3LS41NWguMzVsLS42Mi42Ni43MSwxSDc2bC0uNTUtLjc3LS4xNS4xNnYuNjFINzVWNjMuODNoLjI5WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNiIgZD0iTTc2LjU5LDY1YzAtLjE3LDAtLjMsMC0uNDNoLjI2bDAsLjI2aDBhLjYuNiwwLDAsMSwuNTQtLjNjLjIyLDAsLjU3LjE0LjU3LjY5djFoLS4yOXYtLjkzYzAtLjI2LS4xLS40OC0uMzgtLjQ4YS40Mi40MiwwLDAsMC0uMzkuMy4zMi4zMiwwLDAsMCwwLC4xNHYxaC0uM1oiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTYiIGQ9Ik03OS45Miw2NS4zOGEuNzkuNzksMCwwLDEtLjgxLjg2Ljc3Ljc3LDAsMCwxLS43OC0uODMuOC44LDAsMCwxLC44MS0uODZBLjc3Ljc3LDAsMCwxLDc5LjkyLDY1LjM4Wm0tMS4yOSwwYzAsLjM1LjIuNjIuNDkuNjJzLjQ5LS4yNi40OS0uNjMtLjEzLS42Mi0uNDgtLjYyUzc4LjYzLDY1LjA5LDc4LjYzLDY1LjRaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNODAuMjksNjMuODNoLjI5VjY2LjJoLS4yOVoiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTYiIGQ9Ik04Mi41NCw2NS4zOGEuNzkuNzksMCwwLDEtLjguODYuNzcuNzcsMCwwLDEtLjc4LS44My43OS43OSwwLDAsMSwuOC0uODZBLjc2Ljc2LDAsMCwxLDgyLjU0LDY1LjM4Wm0tMS4yOCwwYzAsLjM1LjIuNjIuNDkuNjJzLjQ5LS4yNi40OS0uNjMtLjE0LS42Mi0uNDgtLjYyUzgxLjI2LDY1LjA5LDgxLjI2LDY1LjRaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNODQuMyw2NmExLDEsMCwwLDEtLjIzLjc0LjkxLjkxLDAsMCwxLS41OS4xOSwxLjExLDEuMTEsMCwwLDEtLjU0LS4xM2wuMDctLjIzYS45MS45MSwwLDAsMCwuNDguMTNjLjMsMCwuNTItLjE2LjUyLS41N3YtLjE3aDBhLjU3LjU3LDAsMCwxLS41MS4yNy43Mi43MiwwLDAsMS0uNjktLjc5Ljc4Ljc4LDAsMCwxLC43My0uODYuNTQuNTQsMCwwLDEsLjUuMjhoMHYtLjI0aC4yNmMwLC4xMSwwLC4yNCwwLC40NFptLS4zLS43NWEuNTMuNTMsMCwwLDAsMC0uMTMuNDMuNDMsMCwwLDAtLjQxLS4zMWMtLjI4LDAtLjQ4LjI0LS40OC42MXMuMTYuNTguNDcuNThhLjQyLjQyLDAsMCwwLC40MS0uMy40NC40NCwwLDAsMCwwLS4xNloiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTYiIGQ9Ik04NS4wOSw2NC4xM2EuMTguMTgsMCwxLDEtLjE4LS4xOEEuMTcuMTcsMCwwLDEsODUuMDksNjQuMTNabS0uMzIsMi4wN1Y2NC41OWguMjlWNjYuMloiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTYiIGQ9Ik04Ni42Myw2NS40OWwtLjIzLjcxaC0uM0w4Ni44Nyw2NGguMzRMODgsNjYuMmgtLjMxbC0uMjQtLjcxWm0uNzQtLjIyLS4yMi0uNjVjLS4wNS0uMTUtLjA4LS4yOC0uMTItLjQxaDBjMCwuMTMtLjA3LjI3LS4xMi40MWwtLjIyLjY1WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNiIgZD0iTTg4LjMsNjUuMTFjMC0uMiwwLS4zNywwLS41MmguMjZsMCwuMjdoMGEuNjMuNjMsMCwwLDEsLjU3LS4zMS43My43MywwLDAsMSwuNjkuODIuNzcuNzcsMCwwLDEtLjc0Ljg3LjU4LjU4LDAsMCwxLS41LS4yNWgwdi44N0g4OC4zWm0uMjkuNDNhLjUzLjUzLDAsMCwwLDAsLjEzQS40NS40NSwwLDAsMCw4OSw2NmMuMzEsMCwuNDktLjI1LjQ5LS42M3MtLjE3LS41OS0uNDgtLjU5YS40Ni40NiwwLDAsMC0uNDQuMzYuNDMuNDMsMCwwLDAsMCwuMTFaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNOTAuMiw2My44M2guMjlWNjYuMkg5MC4yWiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNiIgZD0iTTkxLjMyLDY0LjEzYS4xOC4xOCwwLDAsMS0uMTkuMTguMTcuMTcsMCwwLDEtLjE4LS4xOC4xOC4xOCwwLDAsMSwuMTktLjE4QS4xOC4xOCwwLDAsMSw5MS4zMiw2NC4xM1pNOTEsNjYuMlY2NC41OWguMjlWNjYuMloiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTYiIGQ9Ik05Mi4wNiw2NS4zM2gwbC4xNC0uMTkuNDgtLjU1SDkzbC0uNjIuNjYuNzEsMWgtLjM2bC0uNTYtLjc3LS4xNS4xNnYuNjFoLS4yOVY2My44M2guMjlaIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMS41MyAtMjUuMjcpIi8+PHBhdGggY2xhc3M9ImNscy02IiBkPSJNOTQuNTQsNjUuODJjMCwuMTQsMCwuMjcsMCwuMzhIOTQuM2wwLS4yaDBhLjYyLjYyLDAsMCwxLS41LjI0LjQ1LjQ1LDAsMCwxLS40OS0uNDZjMC0uNC4zNC0uNjEsMS0uNjF2MGEuMzMuMzMsMCwwLDAtLjM3LS4zNy43NC43NCwwLDAsMC0uNDIuMTJsLS4wNy0uMmExLjA3LDEuMDcsMCwwLDEsLjUzLS4xNGMuNSwwLC42Mi4zNC42Mi42NlptLS4yOS0uNDRjLS4zMiwwLS42OC4wNS0uNjguMzZhLjI1LjI1LDAsMCwwLC4yNy4yOC40LjQsMCwwLDAsLjQtLjI3LjI4LjI4LDAsMCwwLDAtLjA5WiIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEuNTMgLTI1LjI3KSIvPjxwYXRoIGNsYXNzPSJjbHMtNiIgZD0iTTk1LjM2LDY0LjJ2LjM5aC40MnYuMjJoLS40MnYuODdjMCwuMiwwLC4zMi4yMi4zMmwuMTcsMHYuMjJhLjgzLjgzLDAsMCwxLS4yNiwwLC40NS40NSwwLDAsMS0uMzItLjEyLjY1LjY1LDAsMCwxLS4xMS0uNDN2LS44OGgtLjI1di0uMjJoLjI1di0uM1oiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTYiIGQ9Ik05Ni40NCw2NC4xM2EuMTguMTgsMCwwLDEtLjE5LjE4LjE3LjE3LDAsMCwxLS4xOC0uMTguMTguMTgsMCwwLDEsLjE5LS4xOEEuMTguMTgsMCwwLDEsOTYuNDQsNjQuMTNabS0uMzMsMi4wN1Y2NC41OWguMjlWNjYuMloiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48cGF0aCBjbGFzcz0iY2xzLTYiIGQ9Ik05Ni45Miw2Ni4yVjY0LjgxSDk2Ljd2LS4yMmguMjJ2LS4wOGEuOC44LDAsMCwxLC4xOS0uNTcuNi42LDAsMCwxLC4zOS0uMTUuOC44LDAsMCwxLC4yNi4wNWwwLC4yM2EuNDUuNDUsMCwwLDAtLjE5LDBjLS4yNSwwLS4zMi4yMi0uMzIuNDd2LjA5aC40di4yMmgtLjRWNjYuMloiIHRyYW5zZm9ybT0idHJhbnNsYXRlKC0xLjUzIC0yNS4yNykiLz48L3N2Zz4=';
  var platform = C.PLATFORM !== 'auto' ? C.PLATFORM : (/android/i.test(navigator.userAgent) ? 'Android' : 'Windows');
  var LKEY = 'kita_lic_' + h32(C.APP_NAME.toLowerCase()), DKEY = 'kita_dev';
  var unlocked = false, listeners = [], root = null, obs = null;

  /* ---------- storage ---------- */
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function storageOK() { try { localStorage.setItem('kita_t', '1'); localStorage.removeItem('kita_t'); return true; } catch (e) { return false; } }
  function readLic() { try { return JSON.parse(lsGet(LKEY) || 'null'); } catch (e) { return null; } }

  /* ---------- hash & HWID ---------- */
  function h32(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function sha(s) {
    if (window.crypto && crypto.subtle && window.TextEncoder) {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) {
        return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
      });
    }
    return Promise.resolve((h32(s) + h32(s.split('').reverse().join('')) + h32(s + 'k') + h32('k' + s) + '000000000000').slice(0, 48));
  }
  function uuid() {
    var a = new Uint8Array(16);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(a); else for (var i = 0; i < 16; i++) a[i] = Math.random() * 256;
    return Array.prototype.map.call(a, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  }
  function nativeId() {   // opsional: dari pembungkus Android (ANDROID_ID) / Electron (machine id)
    try {
      if (window.KITA_DEVICE_ID) return String(window.KITA_DEVICE_ID);
      if (window.KitaNative && typeof window.KitaNative.getDeviceId === 'function') return String(window.KitaNative.getDeviceId());
    } catch (e) {}
    return '';
  }
  function getHwid() {
    var n = nativeId();
    if (n) return sha('native|' + n).then(function (x) { return 'HW-' + x.slice(0, 24).toUpperCase(); });
    var id = lsGet(DKEY);
    if (!id) { id = uuid(); lsSet(DKEY, id); }
    var fp = [navigator.platform, navigator.hardwareConcurrency || 0, navigator.deviceMemory || 0].join('|');
    return sha(id + '|' + fp).then(function (x) { return 'HW-' + x.slice(0, 24).toUpperCase(); });
  }

  /* ---------- server ---------- */
  function api(action, data) {
    var ctl = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { if (ctl) ctl.abort(); }, 20000);
    data.action = action;
    return fetch(C.API_URL, { method: 'POST', redirect: 'follow', body: JSON.stringify(data), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json(); })
      .then(function (j) { clearTimeout(t); return j; })
      .catch(function (e) { clearTimeout(t); e.net = true; throw e; });
  }

  /* ---------- UI ---------- */
  var css = 'html.kita-lock-on{background:#fff!important}' +
    'html.kita-lock-on body>*:not(#kita-lock){display:none!important}' +
    '#kita-lock{position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;' +
    'padding:24px;overflow:auto;background:linear-gradient(180deg,#fff 0%,#f3f6fb 100%);color:#12284c;' +
    'font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:center}' +
    '#kita-lock img{width:min(80vw,480px);height:auto;margin:0 0 30px}' +
    '#kita-lock form{width:min(92vw,380px);display:flex;flex-direction:column;gap:12px}' +
    '#kita-lock input{width:100%;padding:14px 16px;font:600 17px ui-monospace,Consolas,monospace;letter-spacing:1px;text-align:center;' +
    'border:1.5px solid #d3dbe9;border-radius:12px;background:#fff;color:#12284c;outline:none;text-transform:uppercase}' +
    '#kita-lock input:focus{border-color:#4589c8;box-shadow:0 0 0 3px rgba(69,137,200,.18)}' +
    '#kita-lock button{padding:14px;font:600 16px system-ui,sans-serif;border:0;border-radius:12px;background:#12284c;color:#fff;cursor:pointer}' +
    '#kita-lock button:disabled{opacity:.55;cursor:wait}' +
    '#kita-lock .err{min-height:22px;color:#ed1c24;font-size:14px}' +
    '#kita-lock p{margin:14px 0 0;font-size:14px;color:#4a5a78;max-width:380px}' +
    '#kita-lock a{color:#1a56db;font-weight:700;text-decoration:underline;cursor:pointer}';

  function addStyle() {
    if (document.getElementById('kita-lock-css')) return;
    var s = document.createElement('style'); s.id = 'kita-lock-css'; s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  }
  function mount() {
    if (root || !document.body) return;
    root = document.createElement('div'); root.id = 'kita-lock';
    root.innerHTML = '<img alt="KITA" src="' + LOGO + '">' +
      '<form id="kita-form" autocomplete="off"><input id="kita-token" type="text" placeholder="Masukkan Token" ' +
      'autocapitalize="characters" autocomplete="off" spellcheck="false"><button type="submit">Aktivasi</button>' +
      '<div class="err" id="kita-err" role="alert"></div></form>' +
      '<p>Yuuukkk... ngobrol....<br>Langsung <a href="https://bit.ly/4kaQNUK" target="_blank" rel="noopener noreferrer">KLIK INI AJA</a></p>';
    document.body.appendChild(root);
    root.querySelector('#kita-form').addEventListener('submit', onSubmit);
    watch();
  }
  function setErr(m) { var e = document.getElementById('kita-err'); if (e) e.textContent = m || ''; pendingMsg = m || ''; }
  var pendingMsg = '';

  function lockUI(msg) {
    unlocked = false;
    document.documentElement.classList.add('kita-lock-on');
    addStyle();
    if (document.body) mount(); else document.addEventListener('DOMContentLoaded', function () { mount(); setErr(pendingMsg); });
    setErr(msg);
  }
  function unlockUI() {
    unlocked = true;
    if (obs) { obs.disconnect(); obs = null; }
    document.documentElement.classList.remove('kita-lock-on');
    if (root && root.parentNode) root.parentNode.removeChild(root);
    root = null;
    var l = listeners.splice(0); l.forEach(function (f) { try { f(); } catch (e) {} });
    try { window.dispatchEvent(new Event('kita-unlocked')); } catch (e) {}
  }
  function watch() {   // pulihkan lock bila elemen dihapus lewat devtools saat masih terkunci
    if (obs || !window.MutationObserver) return;
    obs = new MutationObserver(function () {
      if (unlocked) return;
      if (!document.documentElement.classList.contains('kita-lock-on')) document.documentElement.classList.add('kita-lock-on');
      if (!document.getElementById('kita-lock')) { root = null; mount(); }
      if (!document.getElementById('kita-lock-css')) addStyle();
    });
    obs.observe(document.documentElement, { attributes: true, childList: true, subtree: true });
  }

  /* ---------- aktivasi & verifikasi ---------- */
  function onSubmit(e) {
    e.preventDefault();
    var inp = document.getElementById('kita-token'), btn = root.querySelector('button');
    var token = (inp.value || '').trim().toUpperCase().replace(/\s+/g, '');
    if (!token) return setErr('Token wajib diisi.');
    if (C.API_URL.indexOf('PASTE_') >= 0) return setErr('Konfigurasi API_URL belum diisi.');
    btn.disabled = true; btn.textContent = 'Memeriksa…'; setErr('');
    getHwid().then(function (hwid) {
      return api('activate', { token: token, hwid: hwid, appName: C.APP_NAME, platform: platform }).then(function (r) {
        if (r.ok) {
          lsSet(LKEY, JSON.stringify({ token: token, hwid: hwid, owner: r.owner || '', last: Date.now() }));
          unlockUI();
        } else setErr(r.message || 'Token tidak valid.');
      });
    }).catch(function () {
      setErr('Aktivasi memerlukan koneksi internet. Periksa koneksi Anda lalu coba lagi.');
    }).then(function () { btn.disabled = false; btn.textContent = 'Aktivasi'; });
  }

  function verify(lic, blocking) {
    return getHwid().then(function (hwid) {
      return api('verify', { token: lic.token, hwid: hwid, appName: C.APP_NAME, platform: platform });
    }).then(function (r) {
      if (r.ok) {
        lic.last = Date.now(); lsSet(LKEY, JSON.stringify(lic));
        if (!unlocked) unlockUI();
      } else if (r.code === 'RATE_LIMIT' || r.code === 'BUSY' || r.code === 'ERROR') {
        if (blocking) setErr(r.message);
      } else {                       // ditolak server: cabut lisensi lokal & kunci
        lsDel(LKEY); lockUI(r.message || 'Lisensi tidak valid.');
      }
    }).catch(function () {           // jaringan bermasalah
      if (blocking) setErr('Hubungkan perangkat ke internet untuk verifikasi lisensi.');
    });
  }

  /* ---------- start ---------- */
  function start() {
    addStyle();
    if (!storageOK()) return lockUI('Penyimpanan perangkat tidak tersedia. Aplikasi tidak dapat diaktivasi.');
    var lic = readLic();
    if (!lic || !lic.token) return lockUI('');
    var age = Date.now() - (lic.last || 0);
    if (age > C.OFFLINE_GRACE_DAYS * 864e5 || age < 0) {   // terlalu lama tidak diverifikasi (atau jam diputar mundur)
      lockUI('Hubungkan perangkat ke internet untuk verifikasi lisensi.');
      verify(lic, true);
    } else {
      unlocked = true;
      verify(lic, false);
    }
    setInterval(function () { var l = readLic(); if (l) verify(l, false); }, Math.max(1, C.RECHECK_HOURS) * 36e5);
    window.addEventListener('online', function () { var l = readLic(); if (l) verify(l, !unlocked); });
  }

  window.KitaLock = {
    isUnlocked: function () { return unlocked; },
    onUnlock: function (fn) { if (unlocked) fn(); else listeners.push(fn); },
    owner: function () { var l = readLic(); return l ? l.owner : ''; },
    marker: MARK
  };
  start();
})();
