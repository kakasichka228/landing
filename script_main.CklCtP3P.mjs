import {t as e} from "./rolldown-runtime.CSo43bdl.mjs";
import {A as t, B as n, C as r, F as i, H as a, I as o, L as s, P as c, T as l, V as u, _ as d, a as f, h as p, i as m, n as h, r as g, t as _, u as v} from "./react.BHKizxKJ.mjs";
import {$ as y, Nt as b, Q as x, Tt as S, X as C, Z as w, at as T, b as E, bt as D, ct as O, et as k, g as A, h as j, it as M, jt as N, l as P, nt as F, p as I, pt as L, y as R} from "./framer.CdtXaQob.mjs";
async function z({routeId: e, pathVariables: n, localeId: l, collectionItemId: u}) {
    let d = H[e].page.preload()
      , f = v(R, {
        children: v(I, {
            children: v(A, {
                children: v(E, {
                    isWebsite: !0,
                    environment: `site`,
                    routeId: e,
                    pathVariables: n,
                    routes: H,
                    collectionUtils: W,
                    framerSiteId: G,
                    notFoundPage: k( () => import(`./L-3Hmt9N3KUjrfxczE7wEYSKdcYLXpEFVMgKefP7xRI.Dq0kWjtH.mjs`)),
                    isReducedMotion: void 0,
                    localeId: l,
                    locales: U,
                    preserveQueryParams: void 0,
                    siteCanonicalURL: `https://detail.co`,
                    EditorBar: a === void 0 ? void 0 : ( () => {
                        if (q) {
                            console.log(`[Framer On-Page Editing] Unavailable because navigator is bot`);
                            return
                        }
                        return k(async () => {
                            a.__framer_editorBarDependencies = {
                                __version: 3,
                                framer: {
                                    useCurrentRoute: L,
                                    useLocaleInfo: D,
                                    useRouter: S
                                },
                                react: {
                                    createElement: v,
                                    Fragment: o,
                                    memo: p,
                                    useCallback: c,
                                    useEffect: i,
                                    useRef: t,
                                    useState: s,
                                    useLayoutEffect: r
                                },
                                "react-dom": {
                                    createPortal: m
                                }
                            };
                            let {createEditorBar: e} = await import(`https://framer.com/edit/init.mjs`);
                            return {
                                default: e()
                            }
                        }
                        )
                    }
                    )(),
                    adaptLayoutToTextDirection: !1,
                    loadSnippetsModule: new j( () => import(`./x0JtXEwO8bGjXZddJF3Dl8_8Ws6y12tsXQAv3fnkTSM.B3n87gl7.mjs`)),
                    initialCollectionItemId: u
                }),
                value: {
                    autobahnNavigation: !1,
                    editorBarDisableFrameAncestorsSecurity: !1,
                    motionDivToDiv: !1,
                    onPageLocalizationSupport: !0,
                    onPageMoveTool: !0,
                    synchronousNavigationOnDesktop: !1,
                    yieldOnTap: !1
                }
            })
        }),
        value: {
            routes: {}
        }
    });
    return await d,
    f
}
function B() {
    K && a.__framer_events.push(arguments)
}
async function V(e, t) {
    function n(e, t, n=!0) {
        if (e.caught || a.__framer_hadFatalError)
            return;
        let r = t?.componentStack;
        if (n) {
            if (console.warn(`Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:
`, e, r),
            Math.random() > .01)
                return
        } else
            console.error(`Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:
`, e, r);
        B(n ? `published_site_load_recoverable_error` : `published_site_load_error`, {
            message: String(e),
            componentStack: r,
            stack: r ? void 0 : e instanceof Error && typeof e.stack == `string` ? e.stack : null
        })
    }
    try {
        let r, i, o, s, c;
        if (e)
            c = JSON.parse(t.dataset.framerHydrateV2),
            r = c.routeId,
            i = c.localeId,
            o = c.pathVariables,
            s = c.breakpoints,
            r = M(H, r);
        else {
            M(H, void 0);
            let e = performance.getEntriesByType(`navigation`)[0]?.serverTiming?.find(e => e.name === `route`)?.description;
            if (e) {
                let t = new URLSearchParams(e);
                r = t.get(`id`),
                i = t.get(`locale`);
                for (let[e,n] of t.entries())
                    e.startsWith(`var.`) && (o ??= {},
                    o[e.slice(4)] = n)
            }
            if (!r || !i) {
                let e = C(H, decodeURIComponent(location.pathname), !0, U);
                r = e.routeId,
                i = e.localeId,
                o = e.pathVariables
            }
        }
        let l = z({
            routeId: r,
            localeId: i,
            pathVariables: o,
            collectionItemId: c?.collectionItemId
        });
        a !== void 0 && (async () => {
            let e = H[r]
              , t = U.find( ({id: e}) => i ? e === i : e === `default`).code
              , n = c?.collectionItemId ?? null;
            if (n === null && e?.collectionId && W) {
                let r = await W[e.collectionId]?.()
                  , [i] = Object.values(o);
                r && typeof i == `string` && (n = await r.getRecordIdBySlug(i, t || void 0) ?? null)
            }
            let s = Intl.DateTimeFormat().resolvedOptions()
              , l = s.timeZone
              , u = s.locale;
            await new Promise(e => {
                document.prerendering ? document.addEventListener(`prerenderingchange`, e, {
                    once: !0
                }) : e()
            }
            ),
            a.__framer_events.push([`published_site_pageview`, {
                framerSiteId: G ?? null,
                version: 2,
                routePath: e?.path || `/`,
                collectionItemId: n,
                framerLocale: t || null,
                webPageId: e?.abTestingVariantId ?? r,
                abTestId: e?.abTestId,
                referrer: document.referrer || null,
                url: a.location.href,
                hostname: a.location.hostname || null,
                pathname: a.location.pathname || null,
                hash: a.location.hash || null,
                search: a.location.search || null,
                timezone: l,
                locale: u
            }, `eager`]),
            await b({
                priority: `background`,
                ensureContinueBeforeUnload: !0,
                continueAfter: `paint`
            }),
            document.dispatchEvent(new CustomEvent(`framer:pageview`,{
                detail: {
                    framerLocale: t || null
                }
            }))
        }
        )();
        let u = await l;
        e ? (N(`framer-rewrite-breakpoints`, () => {
            T(s),
            a.__framer_onRewriteBreakpoints?.(s)
        }
        ),
        (q ? e => e() : d)( () => {
            F(),
            O(),
            _(t, u, {
                onRecoverableError: n
            })
        }
        )) : g(t, {
            onRecoverableError: n
        }).render(u)
    } catch (e) {
        throw n(e, void 0, !1),
        e
    }
}
var H, U, W, G, K, q;
e(( () => {
    if (n(),
    x(),
    l(),
    f(),
    h(),
    H = {
        dPCG5CiD1: {
            elements: {
                c7woGcHrM: `section-ipad`,
                Eqf0WECAV: `section2-1`,
                hu2vZbjnS: `features`,
                vSWMxU0Iu: `section2`,
                wvci8gLym: `section5`,
                Xyn4d8j29: `section1-1`,
                Y0lmTzm7Y: `footer`,
                yUYVBJ824: `section1`,
                ZFirYbnNj: `section4`
            },
            page: k( () => import(`./PkVWefeTAI9P_ovU6zrqxxGktda4Rld1C92pvmbzFrM.CTZOB0bt.mjs`)),
            path: `/`
        },
        eRokRtSTF: {
            elements: {},
            page: k( () => import(`./Dp-zGhM18E_MAmmdIKTzoJYNQ842LtzHP0xRcTTygVI.D97ocrJg.mjs`)),
            path: `/for-mac`
        },
        b0AlJExhc: {
            elements: {
                K1NqVbood: `mac`,
                nILnhpMta: `duo`
            },
            page: k( () => import(`./o4KKo600OmOhrXAzHAUELGOcKoMW910voaGcUziSdIc.DwORglMA.mjs`)),
            path: `/download`
        },
        e6QigsLZG: {
            elements: {},
            page: k( () => import(`./REoikEoDbqc0ieOMhk2gsA057hrImosEZA-h_mtmblk.bbX4zRG1.mjs`)),
            path: `/download-macos`
        },
        ULTnFnDGw: {
            elements: {},
            page: k( () => import(`./2YDDlNBYV3Obj1SiQbwOxfdSakAYGjvBm5PW6tN8pYI.x2ZptMo2.mjs`)),
            path: `/download-ios`
        },
        iFIutkXwa: {
            elements: {},
            page: k( () => import(`./B-InxfLOpz4scCmFwTA1e4o8OaE8V6Y34EkeJzRJ7ic.Cv4eERFF.mjs`)),
            path: `/download-duo`
        },
        eKzgIGKEb: {
            elements: {},
            page: k( () => import(`./g2bvIEGZA136FUQtHObmWtZ0-H6_1cjQ1ZEP057txgM.XNMO4PkT.mjs`)),
            path: `/download-facebook`
        },
        MDcsGhOqV: {
            elements: {},
            page: k( () => import(`./C1KWd35y0jNEwq-CyfxRUW_uEhLwTamgkY6h0KJmAMI.CXBpgcbh.mjs`)),
            path: `/download-google`
        },
        VmTc6rsFJ: {
            elements: {},
            page: k( () => import(`./bb4ohWMmI2AJfWNwujAYEJn-ZNDRLucWE2oXs1ei3T0.CUjTxpYv.mjs`)),
            path: `/download-tiktok`
        },
        z3SQEpcGi: {
            elements: {},
            page: k( () => import(`./HjDjR9rvupadmP0TWDA8n3xOQOvAomTCnuOrXZ1yfAQ.CoRQwgW_.mjs`)),
            path: `/ai`
        },
        alVIRqQjd: {
            elements: {},
            page: k( () => import(`./RjDGLb-Ir2Na6C_BzFFjKOH6FxUHaekjx7vx1gf8W4g.DGw2wjiT.mjs`)),
            path: `/for-podcasts`
        },
        J5vmWLVKK: {
            elements: {},
            page: k( () => import(`./cYghDA-C79yNeJhKz4noKgYHsiBSWtV6TxW2AT-Z7mE.BXDaMd4Q.mjs`)),
            path: `/for-tutorials`
        },
        QfqaXUh_B: {
            elements: {},
            page: k( () => import(`./vs9vKUWTThJq9B5VnTh1n2NMj4IPJ8HP_Ign8lZ0Ing.LzTwBPhV.mjs`)),
            path: `/scene-packs`
        },
        ylVs6u_VA: {
            elements: {},
            page: k( () => import(`./2ZdyfljyAHzuF-JhUDFw7hmHblOjEHogAnJNb1hZn5Q.BTKWaqtF.mjs`)),
            path: `/blog`
        },
        i9VhIZr1T: {
            elements: {},
            page: k( () => import(`./81Eag1pdKkK5qdxFktVb7JcUGUFhiCZBwwEnZzcRXMI.CkOxpQ76.mjs`)),
            path: `/newsletter`
        },
        hyZFw1vpm: {
            elements: {},
            page: k( () => import(`./agHZKRxrvp46FMCTjKa8KqMyxmURe-wSqXoLIdsJKrM.DPFgSwwS.mjs`)),
            path: `/changelog`
        },
        kk8UvX4mw: {
            elements: {},
            page: k( () => import(`./EH-WisBuR1GiWx97X9CAXmBh8XbOsqRadp95mcTA2fU.C3c8coyb.mjs`)),
            path: `/discord`
        },
        C4Umsj4P0: {
            elements: {},
            page: k( () => import(`./bAhGRDZa6U_XnwtWB_TBAtz75u4Ao5hVZRJw5fiL6Mw.CPozoEZ2.mjs`)),
            path: `/android`
        },
        gMV0V9K3L: {
            elements: {},
            page: k( () => import(`./5Ps-v1bQDQxmQULbE6gHJfaJco3a5gH9Px2s19ORy1k.DgwnpKE5.mjs`)),
            path: `/production`
        },
        z_YmVyoEa: {
            elements: {},
            page: k( () => import(`./OyMv5KhNnOVtNKfisb1hdPkegA2Xn23WGClXmpIhehY.VJBxz0To.mjs`)),
            path: `/shortcuts`
        },
        siytawxaw: {
            elements: {},
            page: k( () => import(`./kZ-Jkn45XbnttRp7yl2fPEyDZAFxkyODo_aXcL7igFg.Ba72PPFx.mjs`)),
            path: `/content-creator`
        },
        D4O4dPEtn: {
            elements: {},
            page: k( () => import(`./NeVoySdMGmXMFrXa4jdUFMnV11TFozMp-ARqfvLLrNs.pToYQfIT.mjs`)),
            path: `/cookies`
        },
        ZcwjpAzuD: {
            elements: {},
            page: k( () => import(`./CYZt-GsyuJuV612v1rBW8ST4XdZOu1vqH1rDmO7E_gY.Czmq3ibr.mjs`)),
            path: `/privacy`
        },
        O9HU3CAea: {
            elements: {},
            page: k( () => import(`./Ky9bSfs8zPLi27mXofbeQ4XNwUkpVsDAp6Rc0lqVzkM.XIBxwzFd.mjs`)),
            path: `/terms`
        },
        LVBAXtTV5: {
            elements: {},
            page: k( () => import(`./L-3Hmt9N3KUjrfxczE7wEYSKdcYLXpEFVMgKefP7xRI.Dq0kWjtH.mjs`)),
            path: `/404`
        },
        Fe9x4MYys: {
            elements: {},
            page: k( () => import(`./F8CwPcU6cY-WII4GBsmP6yrBKSJmHt_ivhntQSJjVjU.nmBz6o-R.mjs`)),
            path: `/pricing`
        },
        BCj6FcsZl: {
            elements: {},
            page: k( () => import(`./4uaWUNEs92GB2KJIxoovHml_j4crO-xIX9XBJ_kQiJ0.QELdlLOW.mjs`)),
            path: `/app/help`
        },
        rA9U8MI0F: {
            elements: {
                dKtspQHdx: `whatsnew`,
                UDYWkIn98: `inspiration`
            },
            page: k( () => import(`./yU4lHE8ABIUGWlxmVcTJTWhytHj_Ozx7RLA5AlasYkU.CKfp9_vd.mjs`)),
            path: `/app/explore`
        },
        uzWDXVIR9: {
            elements: {},
            page: k( () => import(`./UcEXErHocTHbCn8zV0xG9K_txXeARdYYYE6vdOb5mPk.DKKuiXRJ.mjs`)),
            path: `/video-assets`
        },
        o17YjyqEi: {
            elements: {
                edk_Sp1S8: `cheatsheets`,
                GJw5KciH7: `connect`,
                RcO0PvrWkmJWfPKEgh: `footer`
            },
            page: k( () => import(`./_-3WJxqRAxiMd-L6jXhFN1YC0LipAQCgiNYYRYkT2j8._wXGJBFY.mjs`)),
            path: `/multiplayer`
        },
        dBCIrsGtW: {
            elements: {
                outL4Y49Q: `howitworks`,
                vuRI_WiVf: `footer`
            },
            page: k( () => import(`./X58qmwhd_mQBAOmncWFPzHsDj71r1kRyx-6pOfl-OkM.hEURmZcb.mjs`)),
            path: `/ai-podcast-editor`
        },
        IVsIV1lCl: {
            elements: {
                Iitv7OCp0: `footer`,
                xEihppEMP: `connect`
            },
            page: k( () => import(`./mo7z4NzTB3FQqzvXmv8jLtCEVCBviHFqQlXDJjxow48.B14NXf6R.mjs`)),
            path: `/course-creation`
        },
        GaO9HPyCD: {
            elements: {
                bu0thWyRS: `footer`,
                pUdfmYA5t: `connect-1`,
                RQDwetz1o: `connect`
            },
            page: k( () => import(`./TvZhXeG4slwQj4s2ddslHEW3TERcPuaUsFoKo8ZlgGI.G6McYTjt.mjs`)),
            path: `/affiliate`
        },
        Z_N6CVxSm: {
            elements: {
                Be4SuCCQC: `connect-1`,
                fxTpHxmcN: `connect`,
                Jk9KWWUMI: `connect-2`,
                NmI5vobGz: `connect-4`,
                WdPZE8qgE: `cheatsheets`,
                wpUJSmSrK: `connect-3`,
                Yl2Q2EtNd: `footer`
            },
            page: k( () => import(`./0CLaQeRnBEIkKkpmZ1HYOAq7Ysea8hEkYfjRf7ELYgY.its8EhrC.mjs`)),
            path: `/beginner-podcasting-cheatsheet`
        },
        lu8oSi6Q5: {
            elements: {
                a2OCNa4pf: `connect-4`,
                B3vb1brE0: `connect-3`,
                caPN9vEOj: `cheatsheets`,
                e6ncbxKxI: `connect-2`,
                IuBBor40S: `footer`,
                NwRpufXg6: `connect`,
                TTvu8C7p0: `connect-1`
            },
            page: k( () => import(`./Ud3QWHhXdFn8JSpV-17NAUHWcIKMmny2U7agHpcTSFE.Da5mL8yz.mjs`)),
            path: `/adding-video-to-your-podcast-cheatsheet`
        },
        jk26P9Wvy: {
            elements: {
                D9KUCDI8X: `connect`,
                H8PrTe6CI: `connect-2`,
                HxRfSx9Qc: `cheatsheets`,
                jqC83ADtZ: `connect-1`,
                kcaFMNJAS: `footer`,
                qL31bMwbF: `connect-3`
            },
            page: k( () => import(`./gC3G0FKvw1MWwxnyEZXJ6Cs8zaO_7DhysZKSiR--u8U.B0rE9ZkK.mjs`)),
            path: `/solo-video-podcast-recording-cheatsheet`
        },
        acsO_BFN8: {
            elements: {
                hJughnqWw: `footer`
            },
            page: k( () => import(`./tEZtp73mb747fU0JM4GyfOQlLMm1mZ-23hTUMlDPfi8.COAnZL4R.mjs`)),
            path: `/academy`
        },
        XAYKcAG2J: {
            elements: {
                yGY_96qqu: `footer`
            },
            page: k( () => import(`./xwu1Tp8YKbcpqKPiPnfEdVzti-9-5FBCaZZbc81trfI.BX_st9AI.mjs`)),
            path: `/academy/podcasts`
        },
        kPhokgb5k: {
            elements: {
                CE_oIe1PY: `footer`
            },
            page: k( () => import(`./iWPA1IzY1OAoQIHxzMDzF_CnMtSJ4YqjZHQQyFqktzU.DH0fdTvb.mjs`)),
            path: `/academy/video`
        },
        v1VQjoafQ: {
            collectionId: `LbvqspPc7`,
            elements: {},
            page: k( () => import(`./Hq0ycH_q5dtk1sg_X9AT8PkyH9wuE2zL4F5kL673VkA.BREyemB1.mjs`)),
            path: `/release-notes/:pc6kgYUFD`
        },
        xUh_QsGZk: {
            collectionId: `QyHrtsTsq`,
            elements: {
                Z8rT4huUd: `footer`
            },
            page: k( () => import(`./ri1nYo0uucth1ICgfaW4CSDGv7vXY8iXgQfMp_Z52rc.CAxAJVIY.mjs`)),
            path: `/duo/:WLyQ2x280`
        },
        xCX4s8ul9: {
            collectionId: `PEQ08MdBo`,
            elements: {
                nMDjsdtS_: `footer`
            },
            page: k( () => import(`./zALTP8AI25M6SGzcNXLLk66OZbn_9gJl81LkCG0pEl8.Ctp1w9kY.mjs`)),
            path: `/academy/:ZblsTZmE8`
        },
        uPbrDQosW: {
            collectionId: `AXrDIDO7G`,
            elements: {
                F3WRNwW9H: `footer`
            },
            page: k( () => import(`./Vs-ZlkT6FgeBWQsaZ1_3sO-wPmcJ5HNKi1ZU-1Uh9Ig.Cp9ftsbA.mjs`)),
            path: `/courses/:Iyyw4cA9F`
        },
        rI1Lr2uSx: {
            collectionId: `mB6EspIzX`,
            elements: {
                aQ8pfHeLI: `footer`
            },
            page: k( () => import(`./9TMq5FjspKqG5P1bj7hxU-086tmUHBWTT8ws0h3ngCU.CLq-oPQw.mjs`)),
            path: `/create/:vUVw9OE9F`
        },
        AWSSYEWDi: {
            collectionId: `PjfrkBT5C`,
            elements: {},
            page: k( () => import(`./zJbrrXHbAUgrfmesoQ9DkhhoWa-sFtlwB86l0XnV9IM.aBkI0Mk5.mjs`)),
            path: `/blog/:CcEuifvbp`
        }
    },
    U = [{
        code: `en-US`,
        id: `default`,
        name: `English`,
        slug: ``,
        textDirection: `ltr`
    }],
    W = {
        AXrDIDO7G: async () => (await import(`./13g-9TRWliQYzBp6ju9vGQpzHETdDr7YXhI1lPVT5xs.kPbivZ4l.mjs`))?.utils,
        LbvqspPc7: async () => (await import(`./__O_0WOdw9zty6H4dJPsO6TE4zgP5Lb2PUg6Nt6rV7A.CjGpINlS.mjs`))?.utils,
        mB6EspIzX: async () => (await import(`./miKm3vPQFR2Y5UxiSNOhPAGer5w5zF3F5OBz9nxLb78.BV3VWTI5.mjs`))?.utils,
        PEQ08MdBo: async () => (await import(`./kSRCd4DR0ZrDcnXxNfnFSyl8yF3cS0qP6Hysoe2skoE.COJwHTpV.mjs`))?.utils,
        PjfrkBT5C: async () => (await import(`./bGWgWy40hLGoooo_3WrJN3Mx5-ICNuDwzcTbbbXGCBo.DgCpbuDy.mjs`))?.utils,
        QyHrtsTsq: async () => (await import(`./_ZpYfokj5XkLIUQ8ODsCYKjXz6iFZAXhuhSIBne-u-g.Cyaz6BHe.mjs`))?.utils
    },
    G = `0dec8a1a3b83e0953fdc50439d6fc5089c119d7485f49372f79e283ce52d02a7`,
    K = typeof document < `u`,
    q = K && /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(u.userAgent),
    K) {
        a.__framer_importFromPackage = (e, t) => () => v(P, {
            error: `Package component not supported: "` + t + `" in "` + e + `"`
        }),
        a.__framer_events = a.__framer_events || [],
        w(),
        y();
        let e = document.getElementById(`main`);
        `framerHydrateV2`in e.dataset ? V(!0, e) : V(!1, e)
    }
}
))();
export {z as getPageRoot};
//# sourceMappingURL=script_main.CklCtP3P.mjs.map
