window.MODAM_API="https://script.google.com/macros/s/AKfycbwT67YzBapiR_dDnKjnjLAIbRzZRsEh2b8Rzd3q5e6auFDiVa5GvggeZZYNMC9s5QMZ/exec";window.MODAM_DIRECT=true;window.MODAM_SW="/upload-6e1f54a95448425c.js";
(function(){document.body.insertAdjacentHTML('afterbegin',"\n<div id=\"app\">\n\n  <!-- ================= \ub85c\uadf8\uc778 \ud654\uba74 (\uacf5\ud1b5) ================= -->\n  <section id=\"loginView\" class=\"login-wrap hidden\" data-savedid=\"\">\n    <div class=\"login-card\">\n      <div class=\"login-brand\">\n        <div class=\"brand-logo\" role=\"img\" aria-label=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624\"></div>\n        <h1 class=\"sr-only\">\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624</h1>\n        <p class=\"login-eyebrow\">WITH US</p>\n      </div>\n      <form id=\"loginForm\" method=\"post\" action=\"#\" autocomplete=\"on\" novalidate>\n      <div class=\"field\">\n        <label for=\"loginId\">\uc544\uc774\ub514</label>\n        <input type=\"text\" id=\"loginId\" name=\"username\" class=\"input\" autocapitalize=\"none\" autocorrect=\"off\" autocomplete=\"username\" spellcheck=\"false\" inputmode=\"url\" lang=\"en\" enterkeyhint=\"next\" placeholder=\"\uc544\uc774\ub514 (\uc601\ubb38)\">\n      </div>\n      <div class=\"field\">\n        <label for=\"loginPw\">\ube44\ubc00\ubc88\ud638</label>\n        <input type=\"password\" id=\"loginPw\" name=\"password\" class=\"input\" autocomplete=\"current-password\" enterkeyhint=\"go\" placeholder=\"\ube44\ubc00\ubc88\ud638\">\n      </div>\n      <label class=\"remember-row\"><input type=\"checkbox\" id=\"rememberId\" checked> \uc544\uc774\ub514 \uc800\uc7a5</label>\n      <div class=\"form-error\" id=\"loginError\" role=\"alert\"></div>\n      <button type=\"submit\" class=\"btn primary block\" id=\"loginBtn\">\ub85c\uadf8\uc778</button>\n      </form>\n      \n    </div>\n    <p class=\"login-copy\">\u00a9 2026 MODAM STUDIO</p>\n  </section>\n\n  <!-- ================= \ub85c\uadf8\uc778 \ud6c4 \uacf5\ud1b5 \ub808\uc774\uc544\uc6c3 ================= -->\n  <div id=\"mainView\" class=\"hidden\" data-go=\"\">\n    <div class=\"topbar\">\n      <div class=\"topbar-inner\">\n        <button type=\"button\" class=\"brand brand-home\" data-action=\"nav\" data-screen=\"home\" aria-label=\"\ud648\uc73c\ub85c\">\n          <span class=\"brand-logo\" aria-hidden=\"true\"></span>\n        </button>\n        <div class=\"sns-links sns-top\"><a class=\"sns-btn web\" href=\"https://modamstudio.co.kr\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \ud648\ud398\uc774\uc9c0\" aria-label=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \ud648\ud398\uc774\uc9c0\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/></svg></a><a class=\"sns-btn ig\" href=\"https://www.instagram.com/modamstudio_/\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \uc778\uc2a4\ud0c0\uadf8\ub7a8\" aria-label=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \uc778\uc2a4\ud0c0\uadf8\ub7a8\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"12\" cy=\"12\" r=\"4.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"17.3\" cy=\"6.7\" r=\"1.2\" fill=\"currentColor\"/></svg></a><a class=\"sns-btn bl\" href=\"https://blog.naver.com/modamstudio\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \ube14\ub85c\uadf8\" aria-label=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \ube14\ub85c\uadf8\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"2.5\" y=\"4\" width=\"19\" height=\"14\" rx=\"4\" fill=\"currentColor\"/><path d=\"M9 18l3 3 3-3\" fill=\"currentColor\"/><text x=\"12\" y=\"14.2\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-size=\"7.2\" font-weight=\"700\" fill=\"var(--sns-bg, #0d0d0d)\">blog</text></svg></a><a class=\"sns-btn yt\" href=\"https://www.youtube.com/channel/UCD_EfRw3C4tvNe8D1eSQvZg\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \uc720\ud29c\ube0c\" aria-label=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \uc720\ud29c\ube0c\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"4\" fill=\"currentColor\"/><path d=\"M10 9l5.2 3L10 15z\" fill=\"var(--sns-bg, #0d0d0d)\"/></svg></a></div>\n<button type=\"button\" class=\"bell-btn\" data-action=\"open-inbox\" aria-label=\"\uc54c\ub9bc\ud568\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" aria-hidden=\"true\"><path d=\"M6 16V11a6 6 0 0112 0v5l1.5 2h-15z\"/><path d=\"M10 20.5a2 2 0 004 0\"/></svg><span class=\"bell-badge hidden\" id=\"bellBadge\">0</span></button>\n        <button type=\"button\" class=\"profile-btn\" data-action=\"open-more\" aria-label=\"\ub0b4 \uacc4\uc815 \uba54\ub274\"><span id=\"profileName\"></span><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M6 9l6 6 6-6\"/></svg></button>\n        <div class=\"userbox\">\n          <span id=\"userChip\" class=\"user-chip\"></span>\n          <button type=\"button\" class=\"link-btn\" data-action=\"open-consent\">\uc704\uce58\uc815\ubcf4 \ub3d9\uc758</button>\n          <button type=\"button\" class=\"link-btn\" data-action=\"open-pw\">\ube44\ubc00\ubc88\ud638</button>\n          <button type=\"button\" class=\"link-btn\" data-action=\"logout\">\ub85c\uadf8\uc544\uc6c3</button>\n        </div>\n      </div>\n    </div>\n\n    <div id=\"consentBanner\" class=\"banner hidden\">\n      <span>\uc704\uce58\uc815\ubcf4 \uc218\uc9d1\u00b7\uc774\uc6a9\uc5d0 \ub3d9\uc758\ud558\uc9c0 \uc54a\uc73c\uc168\uc2b5\ub2c8\ub2e4. \ucd9c\ud1f4\uadfc\uc740 \uc0ac\uc720\ub97c \uae30\uc7ac\ud55c \uc218\uae30 \ub4f1\ub85d\uc73c\ub85c \ucc98\ub9ac\ub429\ub2c8\ub2e4.</span>\n      <button type=\"button\" class=\"btn small\" data-action=\"open-consent\">\ub3d9\uc758\uc11c \ubcf4\uae30</button>\n    </div>\n\n    <div id=\"pushBanner\" class=\"banner push-banner hidden\">\n      <span id=\"pushBannerText\"></span>\n      <span class=\"push-banner-btns\">\n        <button type=\"button\" class=\"btn small primary\" id=\"pushBannerOn\" data-action=\"push-on\">\uc54c\ub9bc \ucf1c\uae30</button>\n        <button type=\"button\" class=\"btn small\" data-action=\"push-later\">\ub098\uc911\uc5d0</button>\n      </span>\n    </div>\n\n    <div id=\"pwBanner\" class=\"banner hidden\">\n      <span>\ucd08\uae30 \ube44\ubc00\ubc88\ud638\ub97c \uc4f0\uace0 \uc788\uc2b5\ub2c8\ub2e4. \uc9c0\uae08 \ubcc0\uacbd\ud558\uc5ec \uc8fc\uc2ed\uc2dc\uc624.</span>\n      <button type=\"button\" class=\"btn small\" data-action=\"open-pw\">\ube44\ubc00\ubc88\ud638 \ubc14\uafb8\uae30</button>\n    </div>\n\n    <div id=\"pageHead\" class=\"page-head hidden\"><h1 id=\"pageTitle\"></h1></div>\n  </div>\n\n  <!-- \uccab \ud654\uba74 '\uc624\ub298 \ub0b4 \uc694\uc57d' \uc704\uc82f (\ub85c\uadf8\uc778 \uc9c1\ud6c4 \uc0c1\ub2e8, \uc11c\ubc84 app.summary \uc751\ub2f5\uc73c\ub85c \uadf8\ub9b0\ub2e4) -->\n  <div id=\"todaySummary\" class=\"today-summary hidden\" aria-label=\"\uc624\ub298 \ub0b4 \uc694\uc57d\"></div>\n\n  <!-- \ud558\ub2e8 \ud0ed: \ub85c\uadf8\uc778\ud55c \uc0ac\ub78c\uc758 \uba54\ub274(\ubaa8\ub4c8)\ub9cc \uc11c\ubc84\uac00 \ub0b4\ub824\uc900 \ubaa9\ub85d\uc73c\ub85c \uadf8\ub9b0\ub2e4 -->\n  <nav id=\"bottomNav\" class=\"bottom-nav hidden\" aria-label=\"\uc8fc \uba54\ub274\"></nav>\n\n  <!-- \ud1a0\uc2a4\ud2b8: alert \ub300\uc2e0 \ud398\uc774\uc9c0 \uc548\uc5d0\uc11c \uc54c\ub824 \uc900\ub2e4 -->\n  <div id=\"toast\" class=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n\n  <!-- \uc704\uce58\uc815\ubcf4 \uc218\uc9d1\u00b7\uc774\uc6a9 \ub3d9\uc758 \ucc3d (\uacc4\uc815\ubcc4, \ub85c\uadf8\uc778 \uc9c1\ud6c4 / \uc0c1\ub2e8 [\uc704\uce58\uc815\ubcf4 \ub3d9\uc758]) -->\n  \n  <div id=\"consentModal\" class=\"modal hidden\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"consentTitle\">\n    <div class=\"modal-card\">\n      <h3 id=\"consentTitle\">\uc704\uce58\uc815\ubcf4 \uc218\uc9d1\u00b7\uc774\uc6a9 \ub3d9\uc758</h3>\n      <p class=\"hint\" id=\"consentVersion\"></p>\n      <p class=\"hint\" id=\"consentIntro\"></p>\n      <p class=\"consent-state\" id=\"consentState\"></p>\n      <ul class=\"consent-list\" id=\"consentItems\"></ul>\n      <label class=\"consent-check\" id=\"consentCheckRow\"><input type=\"checkbox\" id=\"consentCheck\"><span id=\"consentCheckLabel\"></span></label>\n      <div class=\"form-error\" id=\"consentError\" role=\"alert\"></div>\n      <div class=\"panel-actions\" id=\"consentActions\"></div>\n    </div>\n  </div>\n\n  <!-- \uc54c\ub9bc\ud568 (\uc704\ucabd \uc885 \uc544\uc774\ucf58) -->\n  <div id=\"inboxPop\" class=\"inbox-pop hidden\" role=\"dialog\" aria-modal=\"true\" aria-label=\"\uc54c\ub9bc\ud568\">\n    <div class=\"inbox-card\">\n      <div class=\"inbox-head\"><b>\uc54c\ub9bc</b><span class=\"spacer\"></span>\n        <button type=\"button\" class=\"link-btn\" data-action=\"inbox-readall\">\ubaa8\ub450 \uc77d\uc74c</button>\n        <button type=\"button\" class=\"inbox-x\" data-action=\"close-inbox\" aria-label=\"\ub2eb\uae30\">\u2715</button></div>\n      <div id=\"inboxList\" class=\"inbox-list\"></div>\n    </div>\n  </div>\n\n  <!-- \ub0b4 \uacc4\uc815 \uba54\ub274 (\ud3f0\u00b7\ud0dc\ube14\ub9bf \uc704\ucabd \uc774\ub984\uc744 \ub204\ub974\uba74) -->\n  <div id=\"moreSheet\" class=\"sheet hidden\" role=\"dialog\" aria-modal=\"true\" aria-label=\"\ub0b4 \uacc4\uc815\">\n    <div class=\"sheet-card\">\n      <div class=\"sheet-grip\"></div>\n      <div class=\"sheet-user\" id=\"moreUser\"></div>\n      <div class=\"more-grid\" id=\"moreMenus\"></div>\n      <div class=\"more-links\">\n        <button type=\"button\" class=\"more-link\" id=\"pushMoreLink\" data-action=\"push-toggle\">\uc54c\ub9bc \ubc1b\uae30</button>\n        <button type=\"button\" class=\"more-link\" data-action=\"open-consent\">\uc704\uce58\uc815\ubcf4 \ub3d9\uc758</button>\n        <button type=\"button\" class=\"more-link\" data-action=\"open-pw\">\ube44\ubc00\ubc88\ud638 \ubcc0\uacbd</button>\n        <button type=\"button\" class=\"more-link\" data-action=\"logout\">\ub85c\uadf8\uc544\uc6c3</button>\n      </div>\n      <div class=\"sns-links sns-sheet\"><a class=\"sns-btn web\" href=\"https://modamstudio.co.kr\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \ud648\ud398\uc774\uc9c0\" aria-label=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \ud648\ud398\uc774\uc9c0\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/></svg></a><a class=\"sns-btn ig\" href=\"https://www.instagram.com/modamstudio_/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \uc778\uc2a4\ud0c0\uadf8\ub7a8\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"12\" cy=\"12\" r=\"4.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"17.3\" cy=\"6.7\" r=\"1.2\" fill=\"currentColor\"/></svg></a><a class=\"sns-btn bl\" href=\"https://blog.naver.com/modamstudio\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \ube14\ub85c\uadf8\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"2.5\" y=\"4\" width=\"19\" height=\"14\" rx=\"4\" fill=\"currentColor\"/><path d=\"M9 18l3 3 3-3\" fill=\"currentColor\"/><text x=\"12\" y=\"14.2\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-size=\"7.2\" font-weight=\"700\" fill=\"var(--sns-bg, #ffffff)\">blog</text></svg></a><a class=\"sns-btn yt\" href=\"https://www.youtube.com/channel/UCD_EfRw3C4tvNe8D1eSQvZg\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \uc720\ud29c\ube0c\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"4\" fill=\"currentColor\"/><path d=\"M10 9l5.2 3L10 15z\" fill=\"var(--sns-bg, #ffffff)\"/></svg></a></div>\n      <button type=\"button\" class=\"btn block\" data-action=\"close-more\">\ub2eb\uae30</button>\n    </div>\n  </div>\n\n  <!-- \ube44\ubc00\ubc88\ud638 \ubcc0\uacbd \ucc3d (\uacf5\ud1b5) -->\n  <div id=\"pwModal\" class=\"modal hidden\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"pwTitle\">\n    <div class=\"modal-card\">\n      <h3 id=\"pwTitle\">\ube44\ubc00\ubc88\ud638 \ubcc0\uacbd</h3>\n      <p class=\"hint\">\uc0c8 \ube44\ubc00\ubc88\ud638\ub294 8\uc790 \uc774\uc0c1\uc73c\ub85c \uc124\uc815\ud558\uc5ec \uc8fc\uc2ed\uc2dc\uc624.</p>\n      <div class=\"field\"><label for=\"pwCur\">\ud604\uc7ac \ube44\ubc00\ubc88\ud638</label><input type=\"password\" id=\"pwCur\" class=\"input\" autocomplete=\"current-password\"></div>\n      <div class=\"field\"><label for=\"pwNew\">\uc0c8 \ube44\ubc00\ubc88\ud638</label><input type=\"password\" id=\"pwNew\" class=\"input\" autocomplete=\"new-password\"></div>\n      <div class=\"field\"><label for=\"pwNew2\">\uc0c8 \ube44\ubc00\ubc88\ud638 \ud655\uc778</label><input type=\"password\" id=\"pwNew2\" class=\"input\" autocomplete=\"new-password\"></div>\n      <div class=\"form-error\" id=\"pwError\" role=\"alert\"></div>\n      <div class=\"panel-actions\">\n        <button type=\"button\" class=\"btn primary\" id=\"pwSaveBtn\" data-action=\"save-pw\">\uc800\uc7a5</button>\n        <button type=\"button\" class=\"btn\" data-action=\"close-pw\">\ucde8\uc18c</button>\n      </div>\n    </div>\n  </div>\n\n</div>\n\n\n\n<!-- ================= \ud654\uba74 \uc870\uac01(\uae30\ub2a5 \ubaa8\ub4c8\ubcc4) ================= -->\n<!-- ============================================================\n     \ud654\uba74 \uc870\uac01 \u2014 \uacc4\uc815 \uad00\ub9ac (views/Accounts.html)\n     \uc571 \uae30\ubcf8 \uae30\ub2a5: \uc9c1\uc6d0 \uacc4\uc815 \uc0dd\uc131, \ube44\ubc00\ubc88\ud638 \uc7ac\ubc1c\uae09, \uc0ac\uc6a9\uc911\uc9c0/\uc0ac\uc6a9\uc7ac\uac1c\n     (\uad00\ub9ac\uc790\ub9cc \ud558\ub2e8 \ud0ed\uc5d0 \ubcf4\uc778\ub2e4)\n     ============================================================ -->\n<section id=\"screen-accounts\" class=\"screen hidden\" aria-label=\"\uacc4\uc815 \uad00\ub9ac\">\n\n  <!-- \ud55c \ubc88\ub9cc \ubcf4\uc5ec \uc8fc\ub294 \uc544\uc774\ub514\u00b7\uc784\uc2dc \ube44\ubc00\ubc88\ud638 -->\n  <div id=\"accCred\"></div>\n\n  <div class=\"card\">\n    <h2 class=\"sec-title\">\uc9c1\uc6d0 \uacc4\uc815 \uc0dd\uc131</h2>\n    <div class=\"row2\">\n      <div class=\"field\">\n        <label for=\"accName\">\uc774\ub984</label>\n        <input type=\"text\" id=\"accName\" class=\"input\" maxlength=\"30\" placeholder=\"\uc608) \uae40\uc720\ub9bc\" autocomplete=\"off\">\n      </div>\n      <div class=\"field\">\n        <label for=\"accId\">\uc544\uc774\ub514</label>\n        <input type=\"text\" id=\"accId\" class=\"input\" maxlength=\"20\" autocapitalize=\"none\" autocomplete=\"off\" spellcheck=\"false\">\n      </div>\n    </div>\n    <p class=\"hint-inline\">\uc544\uc774\ub514\ub294 \uc601\ubb38 \uc18c\ubb38\uc790\u00b7\uc22b\uc790\u00b7\ubc11\uc904(_) 3~20\uc790\uc785\ub2c8\ub2e4. \ube44\uc6cc \ub450\uba74 \uc790\ub3d9\uc73c\ub85c \uc815\ud574\uc9d1\ub2c8\ub2e4.</p>\n    <button type=\"button\" class=\"btn primary block\" id=\"accAddBtn\" data-action=\"acc-add\">\uacc4\uc815 \uc0dd\uc131</button>\n  </div>\n\n  <div class=\"card\">\n    <h2 class=\"sec-title\">\uacc4\uc815 \ubaa9\ub85d</h2>\n    <div id=\"accList\"><div class=\"skel\" aria-label=\"\ubd88\ub7ec\uc624\ub294 \uc911\"><i></i><i></i><i></i></div></div>\n  </div>\n</section>\n\n\n\n<!-- ============================================================\n     \ud654\uba74 \uc870\uac01 \u2014 \ucd9c\ud1f4\uadfc(GPS) \uae30\ub85d \ubca0\ud0c0 (views/Attendance.html)\n     \ucd9c\ud1f4\uadfc \ubaa8\ub4c8(modules/Attendance.gs)\uc758 \ud654\uba74\n     - \uc9c1\uc6d0: \uc624\ub298 \ucd9c\uadfc/\ud1f4\uadfc \uae30\ub85d \uce74\ub4dc + \ub0b4 \ucd9c\ud1f4\uadfc \uc774\ub825(\ucd5c\uadfc 30\uc77c\u00b7\uc6d4\ubcc4)\n     - \uad00\ub9ac\uc790: \ub0b4 \ucd9c\ud1f4\uadfc / \uc624\ub298 \ud604\ud669 / \uc804\uccb4 \uc774\ub825 / \uc0ac\ubb34\uc2e4 \uc124\uc815\n     ============================================================ -->\n\n\n<section id=\"screen-attendance\" class=\"screen hidden\" aria-label=\"\ucd9c\ud1f4\uadfc \uad00\ub9ac\">\n\n  <div class=\"at-beta-bar\">\n    <span class=\"at-beta-badge\">\uc2dc\ubc94 \uc6b4\uc601</span>\n    <span>\uac1c\uc778\uc704\uce58\uc815\ubcf4 \uc218\uc9d1\u00b7\uc774\uc6a9 \ub3d9\uc758\uac00 \ud544\uc694\ud55c \uc2dc\ubc94 \uc6b4\uc601 \uae30\ub2a5\uc785\ub2c8\ub2e4. \uc704\uce58\uc815\ubcf4\ub294 \uadfc\ubb34\uc9c0 \ud655\uc778 \ubaa9\uc801\uc73c\ub85c\ub9cc \uc0ac\uc6a9\ud569\ub2c8\ub2e4.</span>\n  </div>\n\n  <div id=\"atSubtabs\" class=\"subtabs hidden\" role=\"tablist\"></div>\n  <div id=\"atView\"><div class=\"skel\" aria-label=\"\ubd88\ub7ec\uc624\ub294 \uc911\"><i></i><i></i><i></i></div></div>\n</section>\n\n\n\n<!-- ============================================================\n     \ud654\uba74 \uc870\uac01 \u2014 \uc2a4\ucf00\uc904\ud45c (views/Schedule.html)\n     \uc2a4\ucf00\uc904 \ubaa8\ub4c8(modules/Schedule.gs)\uc758 \ud654\uba74\n     - \uc804 \uc9c1\uc6d0: \uc6d4 \ub2ec\ub825\uacfc \ub0a0\uc9dc\ubcc4 \uc77c\uc815 \ubcf4\uae30\n     - \uad00\ub9ac\uc790: \uc77c\uc815 \ucd94\uac00\u00b7\uc218\uc815\u00b7\uc0ad\uc81c\n     - window.ModamCal: \ud648 \ud654\uba74\ub3c4 \uac19\uc740 \ub2ec\ub825 \uadf8\ub9ac\uae30\ub97c \uc4f4\ub2e4\n     ============================================================ -->\n\n\n<section id=\"screen-schedule\" class=\"screen hidden\" aria-label=\"\uc2a4\ucf00\uc904\ud45c\">\n  <div id=\"scForm\"></div>\n  <div class=\"sc-layout\">\n    <div class=\"card sc-cal-card\">\n      <div id=\"scHead\"></div>\n      <div id=\"scCal\"><div class=\"skel\" aria-label=\"\ubd88\ub7ec\uc624\ub294 \uc911\"><i></i><i></i><i></i></div></div>\n      <div id=\"scLegend\"></div>\n    </div>\n    <div class=\"sc-side\">\n      <div class=\"card\" id=\"scDay\"></div>\n      <div class=\"card\" id=\"scMonthList\"></div>\n    </div>\n  </div>\n</section>\n\n\n\n<!-- ============================================================\n     \ud654\uba74 \uc870\uac01 \u2014 \uc5f0\ucc28 (views/Leave.html)\n     \uc5f0\ucc28 \ubaa8\ub4c8(modules/Leave.gs)\uc758 \ud654\uba74\n     - \uc9c1\uc6d0: \ub0b4 \uc5f0\ucc28(\ubd80\uc5ec\u00b7\uc774\uc6d4\u00b7\uc0ac\uc6a9\u00b7\uc794\uc5ec), \uc2e0\uccad, \ub0b4 \uc2e0\uccad \ubaa9\ub85d(\ub300\uae30 \uc911 \ucde8\uc18c)\n     - \uad00\ub9ac\uc790: \uc2b9\uc778 \ub300\uae30(\uc2b9\uc778/\ubc18\ub824), \uc9c1\uc6d0\ubcc4 \ud604\ud669\u00b7\ubd80\uc5ec \uc77c\uc218 \uc218\uc815, \ub0b4 \uc5f0\ucc28\n     \ud68c\uc0ac \uaddc\uce59: \uc5f0 14\uc77c, \ubbf8\uc0ac\uc6a9\ubd84\uc740 \ub2e4\uc74c \ud574 2\uc6d4 \ub9d0\uae4c\uc9c0 \uc774\uc6d4 \uc0ac\uc6a9, \ubbf8\uc0ac\uc6a9 \uc218\ub2f9 \uc5c6\uc74c\n     ============================================================ -->\n\n\n<section id=\"screen-leave\" class=\"screen hidden\" aria-label=\"\uc5f0\ucc28\">\n  <div id=\"lvSubtabs\" class=\"subtabs hidden\" role=\"tablist\"></div>\n  <div id=\"lvView\"><div class=\"skel\" aria-label=\"\ubd88\ub7ec\uc624\ub294 \uc911\"><i></i><i></i><i></i></div></div>\n</section>\n\n\n\n<!-- ============================================================\n     \ud654\uba74 \uc870\uac01 \u2014 \uc5c5\ubb34\uacf5\uc9c0\u00b7\uae30\uac04\ubcc4 \uc694\uc57d (views/Notice.html)\n     \uacf5\uc9c0 \ubaa8\ub4c8(modules/Notice.gs)\uc758 \ud654\uba74\n     - \uc804 \uc9c1\uc6d0: \uad6c\ubd84 \uce69(\uc804\uccb4/\uc5c5\ubb34\uacf5\uc9c0/\uc77c\uac04/\uc8fc\uac04/\uc6d4\uac04/\uc5f0\uac04) \uc73c\ub85c \uae00 \ubcf4\uae30, \ub313\uae00\u00b7\uba54\ubaa8 \ub2ec\uae30\n     - \uad00\ub9ac\uc790: \uc0c8 \uae00 \uc791\uc131\u00b7\uc218\uc815\u00b7\uc0c1\ub2e8 \uace0\uc815\u00b7\uc0ad\uc81c, \ubaa8\ub4e0 \ub313\uae00 \uc0ad\uc81c\n     - \ucd9c\ucc98\uac00 '\ud074\ub85c\ub4dc\uc815\ub9ac' \uc778 \uae00\uc5d0\ub294 \uc791\uc740 \ubc30\uc9c0\uac00 \ubd99\uace0, \uc904\ubc14\uafc8\u00b7\uac04\ub2e8\ud55c \ubaa9\ub85d\uc774 \ubcf4\uae30 \uc88b\uac8c \uadf8\ub824\uc9c4\ub2e4\n     ============================================================ -->\n\n\n<section id=\"screen-notice\" class=\"screen hidden\" aria-label=\"\uacf5\uc9c0\u00b7\uc694\uc57d\">\n  <div id=\"ncChips\" class=\"chips nc-chips\" role=\"tablist\" aria-label=\"\uad6c\ubd84\"></div>\n  <div id=\"ncToolbar\" class=\"nc-toolbar\"></div>\n  <div id=\"ncFormBox\"></div>\n  <div id=\"ncList\"><div class=\"skel\" aria-label=\"\ubd88\ub7ec\uc624\ub294 \uc911\"><i></i><i></i><i></i></div></div>\n</section>\n\n\n\n<!-- ============================================================\n     \ud654\uba74 \uc870\uac01 \u2014 \uadfc\ubb34 \uc2b9\uc778 (views/Overtime.html)\n     \uc5f0\uc7a5\u00b7\uc57c\uac04\u00b7\uc8fc\ub9d0\uadfc\ubb34 \uc0ac\uc804\uc2b9\uc778 \ubaa8\ub4c8(modules/Overtime.gs)\uc758 \ud654\uba74\n     - \uc9c1\uc6d0: \uc2e0\uccad / \ub0b4 \uc2e0\uccad\n     - \uad00\ub9ac\uc790: \uc2b9\uc778 \ub300\uae30 / \uc804\uccb4 \uc774\ub825\n     ============================================================ -->\n<section id=\"screen-overtime\" class=\"screen hidden\" aria-label=\"\uadfc\ubb34 \uc2b9\uc778\">\n\n  <!-- \uad00\ub9ac\uc790 \uc0c1\ub2e8 \ud1b5\uacc4 -->\n  <div id=\"otStats\" class=\"stats-wrap hidden\" aria-label=\"\uc774\ubc88 \ub2ec \uc694\uc57d\">\n    <div class=\"stats\">\n      <div class=\"stat-card\">\n        <div class=\"stat-label\">\uc774\ubc88 \ub2ec \uc2b9\uc778</div>\n        <div class=\"stat-main\"><span class=\"stat-value\" id=\"otStatCount\">0</span><span class=\"stat-unit\">\uac74</span></div>\n      </div>\n      <div class=\"stat-card\">\n        <div class=\"stat-label\">\uc2b9\uc778\ub41c \ucd1d \uc2dc\uac04</div>\n        <div class=\"stat-main\"><span class=\"stat-value stat-value-time\" id=\"otStatTime\">0\ubd84</span></div>\n      </div>\n      <div class=\"stat-card\">\n        <div class=\"stat-label\">\ucc98\ub9ac \ub300\uae30</div>\n        <div class=\"stat-main\"><span class=\"stat-value\" id=\"otStatPending\">0</span><span class=\"stat-unit\">\uac74</span></div>\n      </div>\n    </div>\n    <div class=\"stats-note\">\n      <span id=\"otStatMonth\"></span>\n      <button type=\"button\" class=\"link-btn inline-refresh\" data-action=\"ot-refresh\">\uc0c8\ub85c\uace0\uce68</button>\n    </div>\n  </div>\n\n  <!-- \ud654\uba74 \uc548 \ud558\uc704 \ud0ed -->\n  <div id=\"otSubtabs\" class=\"subtabs\" role=\"tablist\"></div>\n\n  <!-- \uc9c1\uc6d0: \uc2e0\uccad \ud3fc -->\n  <div id=\"otApplySection\" class=\"hidden\">\n    <div class=\"card form-card\">\n      <div class=\"seg\" role=\"tablist\" aria-label=\"\uc2e0\uccad \uc885\ub958\">\n        <button type=\"button\" class=\"seg-btn active\" data-action=\"ot-mode\" data-mode=\"pre\">\uc0ac\uc804 \uc2e0\uccad</button>\n        <button type=\"button\" class=\"seg-btn\" data-action=\"ot-mode\" data-mode=\"post\">\uc0ac\ud6c4 \uc2e0\uccad</button>\n      </div>\n      <p class=\"hint\" id=\"otApplyHint\"></p>\n\n      <div class=\"field\">\n        <label>\uadfc\ubb34 \uc885\ub958</label>\n        <div class=\"chips\" id=\"otKindChips\"></div>\n      </div>\n\n      <div class=\"field\">\n        <label for=\"otDate\" id=\"otDateLabel\">\uadfc\ubb34\uc77c</label>\n        <input type=\"date\" id=\"otDate\" class=\"input\">\n      </div>\n\n      <div class=\"row2\">\n        <div class=\"field\">\n          <label for=\"otStart\" id=\"otStartLabel\">\uc2dc\uc791 \uc608\uc815</label>\n          <input type=\"time\" id=\"otStart\" class=\"input\">\n        </div>\n        <div class=\"field\">\n          <label for=\"otEnd\" id=\"otEndLabel\">\uc885\ub8cc \uc608\uc815</label>\n          <input type=\"time\" id=\"otEnd\" class=\"input\">\n        </div>\n      </div>\n      <p class=\"hint\" id=\"otOvernightHint\"></p>\n\n      <div class=\"field\">\n        <label for=\"otReason\">\uc0ac\uc720</label>\n        <input type=\"text\" id=\"otReason\" class=\"input\" maxlength=\"120\" placeholder=\"\uc608) \ub0a9\ud488 \uc804 \uc0c9\ubcf4\uc815 \ub9c8\uac10\" autocomplete=\"off\">\n      </div>\n\n      <button type=\"button\" class=\"btn primary block\" id=\"otSubmitBtn\" data-action=\"ot-submit\">\uc2e0\uccad \uc81c\ucd9c</button>\n    </div>\n  </div>\n\n  <!-- \ubaa9\ub85d\u00b7\ubaa9\ub85d \ud544\ud130 \ub4f1\uc774 \ub4e4\uc5b4\uac00\ub294 \uc790\ub9ac -->\n  <div id=\"otView\"></div>\n</section>\n\n\n\n\n<!-- ============================================================\n     \ud654\uba74 \uc870\uac01 \u2014 \ud504\ub85c\uc81d\ud2b8\u00b7\ud3b8\uc9d1 \uc9c4\ud589 \ud604\ud669 + \uad00\ub9ac\uc790 \ucf54\uba58\ud2b8 (views/Project.html)\n     \ud504\ub85c\uc81d\ud2b8 \ubaa8\ub4c8(modules/Project.gs)\uc758 \ud654\uba74\n     - \uc9c1\uc6d0: \ubcf8\uc778\uc774 \ub2f4\ub2f9\uc790\uc778 \ud504\ub85c\uc81d\ud2b8\ub9cc(\uc11c\ubc84 \ud544\ud130). \ub2e8\uacc4\u00b7\ub9c8\uac10\uc77c\u00b7\ub4dc\ub77c\uc774\ube0c \ub9c1\ud06c \ud655\uc778,\n             \ud504\ub85c\uc81d\ud2b8 \uce74\ub4dc \uc544\ub798 \ub313\uae00\ub85c \uc9c4\ud589 \ubcf4\uace0\u00b7\uc9c8\ubb38 \uc791\uc131(\ubcf8\uc778 \ub313\uae00 \uc0ad\uc81c \uac00\ub2a5)\n     - \uad00\ub9ac\uc790: \uc804\uccb4 \ud504\ub85c\uc81d\ud2b8(\uc0c1\ud0dc\u00b7\ub2e8\uacc4\u00b7\ub2f4\ub2f9\uc790 \ud544\ud130), \ub4f1\ub85d\u00b7\uc218\uc815\u00b7\ub2e8\uacc4 \ube60\ub978 \ubcc0\uacbd,\n               \uad00\ub9ac\uc790 \ud53c\ub4dc\ubc31 \ucf54\uba58\ud2b8(\uce74\ub4dc\uc5d0 \uac15\uc870 \ud45c\uc2dc), \ubaa8\ub4e0 \ub313\uae00 \uc0ad\uc81c\n     ============================================================ -->\n\n\n<section id=\"screen-project\" class=\"screen hidden\" aria-label=\"\ud504\ub85c\uc81d\ud2b8\">\n\n  <!-- \uad00\ub9ac\uc790 \ud544\ud130 (\uc0c1\ud0dc\u00b7\ub2e8\uacc4\u00b7\ub2f4\ub2f9\uc790) -->\n  <div id=\"pjFilters\" class=\"hidden\">\n    <div class=\"filters pj-filters\">\n      <div><label class=\"flabel\" for=\"pjFilterStatus\">\uc0c1\ud0dc</label><select class=\"input\" id=\"pjFilterStatus\"></select></div>\n      <div><label class=\"flabel\" for=\"pjFilterStage\">\ub2e8\uacc4</label><select class=\"input\" id=\"pjFilterStage\"></select></div>\n    </div>\n    <div class=\"filters pj-filters\" style=\"grid-template-columns: 1fr;\">\n      <div><label class=\"flabel\" for=\"pjFilterAssignee\">\ub2f4\ub2f9\uc790</label><select class=\"input\" id=\"pjFilterAssignee\"></select></div>\n    </div>\n  </div>\n\n  <div id=\"pjToolbar\" class=\"pj-toolbar\"></div>\n  <div id=\"pjFormBox\"></div>\n  <div id=\"pjList\"><div class=\"skel\" aria-label=\"\ubd88\ub7ec\uc624\ub294 \uc911\"><i></i><i></i><i></i></div></div>\n</section>\n\n\n\n<!-- ============================================================\n     \ud654\uba74 \uc870\uac01 \u2014 \uc778\uc0ac\uce74\ub4dc\u00b7\uc778\uc0ac\uc815\ubcf4 (\uad00\ub9ac\uc790 \uc804\uc6a9, views/Hr.html)\n     \uc778\uc0ac \ubaa8\ub4c8(modules/Hr.gs)\uc758 \ud654\uba74\n     - \uad00\ub9ac\uc790\ub9cc \ud558\ub2e8 \ud0ed\uc5d0 \ubcf4\uc778\ub2e4 (\uba54\ub274 roles: [\uad00\ub9ac\uc790], \uc11c\ubc84 requirePermission_ hr.read/hr.write)\n     - \uc9c1\uc6d0\ubcc4: \uc9c1\ubb34\u00b7\uc785\uc0ac\uc77c\u00b7\uc5f0\ub77d\ucc98\u00b7\ube44\uc0c1\uc5f0\ub77d\ucc98\u00b7\uacc4\uc57d\ud615\ud0dc\u00b7\uae09\uc5ec\uc77c\u00b7\uae30\ubcf8\uae09 \ucc38\uace0\uba54\ubaa8\u00b7\n               \uadfc\ub85c\uacc4\uc57d\uc11c \ub9c1\ud06c\u00b7\uc704\uce58\ub3d9\uc758\uc11c \ub9c1\ud06c\u00b7\ube44\uace0\n     - \uc790\ub3d9 \uacc4\uc0b0: \uc785\uc0ac\uc77c \uae30\uc900 \uadfc\uc18d \uae30\uac04, \ub204\uc801 \ucd9c\uadfc\uc77c\uc218, \uc2b9\uc778 \uc5f0\uc7a5\uc2dc\uac04\n     ============================================================ -->\n\n\n<section id=\"screen-hr\" class=\"screen hidden\" aria-label=\"\uc778\uc0ac\uce74\ub4dc\">\n  <p class=\"hr-priv\">\uad00\ub9ac\uc790 \uc804\uc6a9 \ud654\uba74\uc785\ub2c8\ub2e4. \uc5f0\ub77d\ucc98\u00b7\uadfc\ub85c\uacc4\uc57d\uc11c \ub4f1 \uc778\uc0ac \uc815\ubcf4\ub294 \uc2dc\ud2b8\uac00 \uc544\ub2c8\ub77c \uc774 \ud654\uba74(\uad00\ub9ac\uc790 \ub85c\uadf8\uc778)\uc73c\ub85c\ub9cc \ubd05\ub2c8\ub2e4.</p>\n  <div id=\"hrFormBox\"></div>\n  <div id=\"hrList\"><div class=\"skel\" aria-label=\"\ubd88\ub7ec\uc624\ub294 \uc911\"><i></i><i></i><i></i></div></div>\n</section>\n\n\n\n<!-- ============================================================\n     \ud654\uba74 \uc870\uac01 \u2014 \uc704\uce58\uc815\ubcf4 \ub3d9\uc758 \ud604\ud669 (\uad00\ub9ac\uc790 \uc804\uc6a9, views/Consent.html)\n     \uc704\uce58\ub3d9\uc758 \ubaa8\ub4c8(modules/Consent.gs)\uc758 \ud654\uba74\n     - \uad00\ub9ac\uc790\ub9cc \ud558\ub2e8 \ud0ed\uc5d0 \ubcf4\uc778\ub2e4 (\uba54\ub274 roles: [\uad00\ub9ac\uc790], \uc11c\ubc84 requirePermission_ consent.viewAll)\n     - \uacc4\uc815\ubcc4 \ud604\uc7ac \uc0c1\ud0dc(\ub3d9\uc758/\uac70\ubd80/\ucca0\ud68c/\ubbf8\uc120\ud0dd)\uc640 \ubcc0\uacbd \uc774\ub825, \ub3d9\uc758\ubb38 \ubc84\uc804\n     ============================================================ -->\n\n\n<section id=\"screen-consent\" class=\"screen hidden\" aria-label=\"\uc704\uce58\uc815\ubcf4 \ub3d9\uc758 \ud604\ud669\">\n  <p class=\"lc-meta\" id=\"lcMeta\">\uad00\ub9ac\uc790 \uc804\uc6a9 \ud654\uba74\uc785\ub2c8\ub2e4. \uc9c1\uc6d0\uc5d0\uac8c\ub294 \uc774 \ud0ed\uc774 \ubcf4\uc774\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4.</p>\n  <div id=\"lcList\"><div class=\"skel\" aria-label=\"\ubd88\ub7ec\uc624\ub294 \uc911\"><i></i><i></i><i></i></div></div>\n</section>\n\n\n\n<!-- ============================================================\n     \ud654\uba74 \uc870\uac01 \u2014 \uc54c\ub9bc \ubcf4\ub0b4\uae30 (\uad00\ub9ac\uc790 \uc804\uc6a9, views/Push.html)\n     \ud478\uc2dc \ubaa8\ub4c8(modules/Push.gs)\uc758 \ud654\uba74\n     - \uc81c\ubaa9\u00b7\ub0b4\uc6a9\u00b7\ubc1b\ub294 \uc0ac\ub78c(\uc804\uccb4/\uc120\ud0dd)\u00b7\ub20c\ub800\uc744 \ub54c \uc5f4 \ud654\uba74\uc744 \uc815\ud574 \ubcf4\ub0b8\ub2e4\n     - \uc9c1\uc6d0\ubcc4 \uc54c\ub9bc \ubc1b\ub294 \uae30\uae30 \uc218, \ubcf4\ub0b8 \uae30\ub85d\n     ============================================================ -->\n\n\n<section id=\"screen-push\" class=\"screen hidden\" aria-label=\"\uc54c\ub9bc \ubcf4\ub0b4\uae30\">\n  <div id=\"psView\"><div class=\"skel\" aria-label=\"\ubd88\ub7ec\uc624\ub294 \uc911\"><i></i><i></i><i></i></div></div>\n</section>\n\n\n\n<!-- ============================================================\n     \ud654\uba74 \uc870\uac01 \u2014 \ud648 (views/Home.html)\n     \ub85c\uadf8\uc778\ud558\uba74 \ucc98\uc74c \ubcf4\uc774\ub294 \ud654\uba74. \uc6d4 \uc2a4\ucf00\uc904 \ub2ec\ub825 + \uc774\ubc88 \ub2ec \uc694\uc57d + \uba54\ub274\ubcc4 \uc694\uc57d \uce74\ub4dc.\n     \ub370\uc774\ud130\ub294 \uc571\uc744 \uc5f4 \ub54c \ud55c \ubc88\uc5d0 \ubc1b\uc740 \ubb36\uc74c(app.start)\uc758 home \uc744 \uc4f0\uace0, \uc624\ub798\ub418\uba74 \ub4a4\uc5d0\uc11c \uc0c8\ub85c \ubc1b\ub294\ub2e4.\n     ============================================================ -->\n\n\n<section id=\"screen-home\" class=\"screen hidden\" aria-label=\"\ud648\">\n  <div id=\"hmBody\"><div class=\"skel\" aria-label=\"\ubd88\ub7ec\uc624\ub294 \uc911\"><i></i><i></i><i></i></div></div>\n</section>\n\n\n\n\n  <footer class=\"app-footer\">\n    <div class=\"sns-links sns-foot\"><a class=\"sns-btn web\" href=\"https://modamstudio.co.kr\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \ud648\ud398\uc774\uc9c0\" aria-label=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \ud648\ud398\uc774\uc9c0\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path d=\"M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/></svg></a><a class=\"sns-btn ig\" href=\"https://www.instagram.com/modamstudio_/\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \uc778\uc2a4\ud0c0\uadf8\ub7a8\" aria-label=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \uc778\uc2a4\ud0c0\uadf8\ub7a8\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"12\" cy=\"12\" r=\"4.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"17.3\" cy=\"6.7\" r=\"1.2\" fill=\"currentColor\"/></svg></a><a class=\"sns-btn bl\" href=\"https://blog.naver.com/modamstudio\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \ube14\ub85c\uadf8\" aria-label=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \ube14\ub85c\uadf8\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"2.5\" y=\"4\" width=\"19\" height=\"14\" rx=\"4\" fill=\"currentColor\"/><path d=\"M9 18l3 3 3-3\" fill=\"currentColor\"/><text x=\"12\" y=\"14.2\" text-anchor=\"middle\" font-family=\"Arial, sans-serif\" font-size=\"7.2\" font-weight=\"700\" fill=\"var(--sns-bg, #0d0d0d)\">blog</text></svg></a><a class=\"sns-btn yt\" href=\"https://www.youtube.com/channel/UCD_EfRw3C4tvNe8D1eSQvZg\" target=\"_blank\" rel=\"noopener noreferrer\" title=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \uc720\ud29c\ube0c\" aria-label=\"\ubaa8\ub2f4 \uc2a4\ud29c\ub514\uc624 \uc720\ud29c\ube0c\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"4\" fill=\"currentColor\"/><path d=\"M10 9l5.2 3L10 15z\" fill=\"var(--sns-bg, #0d0d0d)\"/></svg></a></div>\n    <p class=\"app-copy\">\u00a9 Modam Studio</p>\n  </footer>\n\n\n");})();

/* ============================================================
 * 공통 화면 코드 (Index.html)
 *  - 로그인·세션·비밀번호 변경, 하단 탭, 토스트, 화면 전환
 *  - 각 화면 조각(views/*.html)은 ModamApp.registerView('이름', { onShow: ... })
 *    로 자기 화면을 등록한다.
 *  - 서버와는 google.script.run.rpc('모듈.동작', 토큰, 값) 하나로만 통신한다.
 * ============================================================ */
(function () {
  'use strict';

  var LS_TOKEN = 'modam_approval_token_v1';
  var LS_SAVED_ID = 'modam_saved_id_v1'; // 아이디만 저장(비밀번호는 저장하지 않음)
  var LS_BOOT = 'modam_last_view_v1';     // 마지막으로 본 화면 데이터(다음에 열 때 먼저 띄움, 로그아웃하면 지움)
  // 사파리 등은 구글이 끼워 넣은 화면 안의 저장값을 오래 두지 않는다.
  // 그래서 회사 입구 페이지(modamstudio.co.kr)가 아이디를 대신 보관하고, 주소의 savedid 값으로 넘겨준다(sid는 구글이 쓰는 이름이라 쓰면 안 열림).
  var ENTRY_ORIGINS = ['https://app.modamstudio.co.kr', 'https://modamstudio.github.io', 'https://modamstudio.co.kr', 'https://www.modamstudio.co.kr'];
  var bridgeSid = '';
  function validSid(v) { return typeof v === 'string' && /^[a-z0-9_]{3,20}$/.test(v); }
  // 아이디 칸에 한글 자판으로 친 글자를 같은 자리의 영문으로 바꾼다(예: ㅈㅐㅐ → woo). PC는 웹페이지가 입력기를 바꿀 수 없어서 이렇게 처리한다.
  var KO_CHO = ['r','R','s','e','E','f','a','q','Q','t','T','d','w','W','c','z','x','v','g'];
  var KO_JUNG = ['k','o','i','O','j','p','u','P','h','hk','ho','hl','y','n','nj','np','nl','b','m','ml','l'];
  var KO_JONG = ['','r','R','rt','s','sw','sg','e','f','fr','fa','fq','ft','fx','fv','fg','a','q','qt','t','T','d','w','c','z','x','v','g'];
  var KO_JAMO = { 'ㄱ':'r','ㄲ':'R','ㄳ':'rt','ㄴ':'s','ㄵ':'sw','ㄶ':'sg','ㄷ':'e','ㄸ':'E','ㄹ':'f','ㄺ':'fr','ㄻ':'fa','ㄼ':'fq','ㄽ':'ft','ㄾ':'fx','ㄿ':'fv','ㅀ':'fg','ㅁ':'a','ㅂ':'q','ㅃ':'Q','ㅄ':'qt','ㅅ':'t','ㅆ':'T','ㅇ':'d','ㅈ':'w','ㅉ':'W','ㅊ':'c','ㅋ':'z','ㅌ':'x','ㅍ':'v','ㅎ':'g',
    'ㅏ':'k','ㅐ':'o','ㅑ':'i','ㅒ':'O','ㅓ':'j','ㅔ':'p','ㅕ':'u','ㅖ':'P','ㅗ':'h','ㅘ':'hk','ㅙ':'ho','ㅚ':'hl','ㅛ':'y','ㅜ':'n','ㅝ':'nj','ㅞ':'np','ㅟ':'nl','ㅠ':'b','ㅡ':'m','ㅢ':'ml','ㅣ':'l' };
  function koToQwerty(str) {
    var out = '';
    for (var i = 0; i < str.length; i++) {
      var ch = str.charAt(i), c = str.charCodeAt(i);
      if (c >= 0xAC00 && c <= 0xD7A3) {
        var n = c - 0xAC00;
        out += KO_CHO[Math.floor(n / 588)] + KO_JUNG[Math.floor((n % 588) / 28)] + KO_JONG[n % 28];
      } else if (KO_JAMO[ch]) {
        out += KO_JAMO[ch];
      } else {
        out += ch;
      }
    }
    return out.toLowerCase();
  }
  function fixIdBox(box) {
    if (!box || !/[\u3131-\u318E\uAC00-\uD7A3]/.test(box.value)) return;
    box.value = koToQwerty(box.value);
    try { box.setSelectionRange(box.value.length, box.value.length); } catch (e) {}
  }
  document.addEventListener('compositionend', function (ev) {
    if (ev.target && ev.target.id === 'loginId') setTimeout(function () { fixIdBox(ev.target); }, 0);
  });
  document.addEventListener('input', function (ev) {
    if (ev.target && ev.target.id === 'loginId' && !ev.isComposing) fixIdBox(ev.target);
  });
  document.addEventListener('focusout', function (ev) {
    if (ev.target && ev.target.id === 'loginId') fixIdBox(ev.target);
  });

  function readSavedId() {
    if (bridgeSid) return bridgeSid; // 입구 페이지가 보관한 값이 가장 확실하다
    var sid = null;
    try { sid = localStorage.getItem(LS_SAVED_ID); } catch (e) {}
    return sid;
  }
  function tellEntryPage(id) {
    // 입구 페이지에만 전달(다른 사이트가 이 앱을 끼워 넣어도 그쪽에는 가지 않음)
    for (var i = 0; i < ENTRY_ORIGINS.length; i++) {
      try { window.top.postMessage({ type: 'modam-saved-id', id: id || '' }, ENTRY_ORIGINS[i]); } catch (e) {}
    }
  }
  var state = {
    token: null,
    user: null,
    pwIsInitial: false,
    menus: [],
    config: {},
    activeKey: '',
    summary: null,
    home: null,
    homeAt: 0
  };
  var views = {};
  var toastTimer = null;

  function $(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  function todayKst() {
    try {
      return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' });
    } catch (e) {
      var d = new Date(Date.now() + 9 * 3600 * 1000);
      return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate());
    }
  }

  function koDate(d) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d || '')) return d || '-';
    var p = d.split('-');
    var dt = new Date(Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2])));
    var wd = ['일', '월', '화', '수', '목', '금', '토'][dt.getUTCDay()];
    return d + ' (' + wd + ')';
  }

  function fmtDuration(mins) {
    mins = Number(mins) || 0;
    var h = Math.floor(mins / 60);
    var m = mins % 60;
    if (h === 0) return m + '분';
    return m === 0 ? h + '시간' : h + '시간 ' + m + '분';
  }

  function toast(msg, isError) {
    var el = $('toast');
    el.textContent = msg;
    el.className = 'toast show' + (isError ? ' error' : '');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.className = 'toast' + (isError ? ' error' : '');
    }, isError ? 4200 : 2600);
  }

  function setBusy(btn, busy, busyText) {
    if (!btn) return;
    if (busy) {
      btn.setAttribute('data-label', btn.textContent);
      btn.disabled = true;
      btn.textContent = busyText || '처리 중…';
    } else {
      btn.disabled = false;
      var label = btn.getAttribute('data-label');
      if (label) btn.textContent = label;
    }
  }

  function findActionEl(node) {
    var el = node;
    while (el && el !== document) {
      if (el.getAttribute && el.getAttribute('data-action')) return el;
      el = el.parentNode;
    }
    return null;
  }

  function copyText(text, onDone) {
    function fallback() {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        if (onDone) onDone(ok);
      } catch (e2) { if (onDone) onDone(false); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        if (onDone) onDone(true);
      }, fallback);
    } else {
      fallback();
    }
  }

  /* ---------- 서버 통신 (라우터 rpc 하나만 노출) ---------- */
  // 회사 주소에서 직접 연 화면(v2)은 API 주소로, Apps Script 화면은 google.script.run 으로 보낸다.
  var API_URL = (typeof window.MODAM_API === 'string') ? window.MODAM_API : '';
  function gsRpc(action, token, payload, also) {
    if (API_URL) {
      return fetch(API_URL, {
        method: 'POST', redirect: 'follow', credentials: 'omit', cache: 'no-store',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: action, token: token || '', payload: payload || {}, also: also || null })
      }).then(function (r) {
        if (!r.ok) { var e1 = new Error('서버 응답 오류(' + r.status + ')'); e1.code = 'NETWORK'; throw e1; }
        return r.json();
      }).catch(function (err) {
        if (err && err.code) throw err;
        var e2 = new Error('네트워크 연결을 확인하여 주십시오.'); e2.code = 'NETWORK'; throw e2;
      });
    }
    return new Promise(function (resolve, reject) {
      var runner = google.script.run
        .withSuccessHandler(function (res) { resolve(res); })
        .withFailureHandler(function (err) { reject(err); });
      runner.rpc(action, token || '', payload || {}, also || null);
    });
  }

  /* ---------- 화면 데이터 잠깐 기억 (다시 연 화면은 바로 보이고, 뒤에서 새로 확인) ----------
   *  - 아래 목록의 '읽기' 요청만 기억한다. 저장·승인 같은 쓰기 요청을 하면 기억을 모두 지운다.
   *  - 기억한 값으로 먼저 그리고, 서버 값이 다르면 한 번 더 그린다(같으면 그대로).
   */
  var CACHE_READS = {
    'notice.list': 1, 'project.all': 1, 'project.myList': 1, 'overtime.myList': 1, 'overtime.dashboard': 1,
    'overtime.history': 1, 'attendance.myList': 1, 'attendance.adminToday': 1, 'attendance.adminHistory': 1,
    'hr.list': 1, 'account.list': 1, 'consent.adminList': 1, 'schedule.month': 1, 'leave.my': 1, 'leave.admin': 1
  };
  var NO_CLEAR = { 'inbox.list': 1, 'inbox.read': 1, 'inbox.count': 1, 'push.key': 1, 'push.subscribe': 1, 'push.unsubscribe': 1, 'push.overview': 1, 'app.home': 1, 'app.start': 1, 'app.summary': 1, 'app.bootstrap': 1, 'consent.status': 1, 'attendance.today': 1, 'attendance.settlement': 1 };
  var CACHE_MAX_AGE = 10 * 60 * 1000;
  var rcache = {};
  function cacheKey(action, payload) { return action + '|' + JSON.stringify(payload || {}); }
  function clearCache() { rcache = {}; }
  function seedCache(action, payload, res) {
    if (CACHE_READS[action] && res) rcache[cacheKey(action, payload)] = { at: Date.now(), res: res, json: JSON.stringify(res) };
  }

  /** 기억한 값으로 먼저 응답하고, 새 값이 다르면 then 을 한 번 더 부르는 객체(Promise 와 같은 모양) */
  function swrThenable(cached, freshPromise) {
    var okFns = [], errFns = [];
    var settledFresh = false;
    freshPromise.then(function (res) {
      settledFresh = true;
      if (JSON.stringify(res) === cached.json) return;
      okFns.forEach(function (fn) { try { fn(res); } catch (e) {} });
    }, function () { settledFresh = true; });
    var t = {
      then: function (onOk, onErr) {
        if (onOk) okFns.push(onOk);
        if (onErr) errFns.push(onErr);
        return Promise.resolve(cached.res).then(onOk, onErr);
      },
      catch: function (onErr) { return Promise.resolve(cached.res).catch(onErr); }
    };
    return t;
  }

  /* 저장(쓰기) 요청에 '지금 화면이 다시 부를 읽기'를 함께 실어 보낸다 → 저장 뒤 왕복 한 번이 줄고 회색 뼈대가 안 뜬다 */
  var screenReads = {};      // 화면별 최근 읽기 요청
  var SEED_FRESH_MS = 6000;  // 저장 응답으로 받은 값은 이 시간 안에는 서버에 다시 묻지 않는다
  function noteRead(action, payload) {
    var k = state.activeKey || 'home';
    var list = screenReads[k] || (screenReads[k] = []);
    var ck = cacheKey(action, payload);
    for (var i = 0; i < list.length; i++) if (list[i].key === ck) { list.splice(i, 1); break; }
    list.push({ key: ck, action: action, payload: payload || {} });
    if (list.length > 3) list.shift();
  }
  function alsoReads() {
    var list = (screenReads[state.activeKey || 'home'] || []).map(function (x) { return { action: x.action, payload: x.payload }; });
    if (state.home) list.push({ action: 'app.home', payload: {} });
    return list.slice(-4);
  }
  function applyAlso(also, results) {
    if (!also || !results) return;
    var now = Date.now();
    also.forEach(function (a, i) {
      var r = results[i];
      if (!r || r.ok !== true) return;
      if (a.action === 'app.home') {
        state.home = r.home; state.homeAt = now;
        if (r.home && r.home.inbox) setBell(r.home.inbox.unread);
        if (r.home && r.home.schedule) seedCache('schedule.month', { ym: r.home.schedule.ym }, r.home.schedule);
        return;
      }
      rcache[cacheKey(a.action, a.payload)] = { at: now, res: r, json: JSON.stringify(r), seeded: true };
    });
    saveBootSoon();
  }

  function call(action, payload) {
    var isRead = !!CACHE_READS[action];
    var isWrite = !isRead && !NO_CLEAR[action];
    var key = isRead ? cacheKey(action, payload) : '';
    if (isRead) {
      noteRead(action, payload);
      var hit = rcache[key];
      if (hit && hit.seeded && (Date.now() - hit.at) < SEED_FRESH_MS) return Promise.resolve(hit.res);
    }
    var also = isWrite ? alsoReads() : null;
    var fresh = rawCall(action, payload, also).then(function (res) {
      if (isRead) { rcache[key] = { at: Date.now(), res: res, json: JSON.stringify(res) }; saveBootSoon(); }
      if (isWrite) { clearCache(); applyAlso(also, res.also); }
      return res;
    });
    if (isRead && rcache[key] && (Date.now() - rcache[key].at) < CACHE_MAX_AGE) {
      fresh.catch(function () {});
      return swrThenable(rcache[key], fresh);
    }
    return fresh;
  }

  /** 미리 받아 두기 (화면을 처음 열 때도 바로 보이도록) */
  function prefetch(action, payload) {
    var key = cacheKey(action, payload);
    if (rcache[key]) return;
    rawCall(action, payload).then(function (res) {
      rcache[key] = { at: Date.now(), res: res, json: JSON.stringify(res) };
    }).catch(function () {});
  }

  function rawCall(action, payload, also) {
    return gsRpc(action, state.token, payload || {}, also).then(function (res) {
      if (!res || res.ok !== true) {
        var err = new Error((res && res.error) ? res.error : '요청을 처리하지 못했습니다.');
        err.code = (res && res.code) ? res.code : 'ERROR';
        if (err.code === 'AUTH') {
          clearSession();
          showLogin(err.message);
        }
        throw err;
      }
      return res;
    }).catch(function (err) {
      if (err && err.code && err.code !== 'NETWORK') throw err;
      var e2 = new Error((err && err.message) ? err.message : '서버에 연결하지 못했습니다. 인터넷 연결을 확인하여 주십시오.');
      e2.code = 'NETWORK';
      throw e2;
    });
  }

  /* ---------- 세션·화면 전환 ---------- */
  function clearSession() {
    state.token = null;
    state.user = null;
    state.pwIsInitial = false;
    state.menus = [];
    state.config = {};
    state.consent = null;
    state.consentNotice = null;
    state.activeKey = '';
    state.summary = null;
    state.home = null;
    state.homeAt = 0;
    clearCache();
    screenReads = {};
    try { localStorage.removeItem(LS_TOKEN); localStorage.removeItem(LS_BOOT); } catch (e) {}
  }

  /* ---------- 첫 화면 '오늘 내 요약' 위젯 ---------- */
  function timeShort(t) {
    return /^\d{2}:\d{2}$/.test(t || '') ? t : '';
  }

  function summaryAttendanceText(a) {
    if (!a) return null;
    if (a.status === '근무중') {
      return '근무중 · ' + (timeShort(a.checkIn) || '') + ' 출근' + (a.carryOver ? ' (' + a.workDate + ')' : '');
    }
    if (a.status === '퇴근완료') {
      return '퇴근완료 · ' + (timeShort(a.checkIn) || '-') + '~' + (timeShort(a.checkOut) || '-');
    }
    return '미출근 · 아직 출근 전';
  }

  function summaryNoticeText(n) {
    if (!n) return null;
    if (!n.recent || !n.recent.length) return '등록된 공지·요약 없음';
    var top = n.recent[0];
    var text = '[' + (top.kindLabel || top.kind || '공지') + '] ' + (top.title || '');
    if (n.recent.length > 1) text += ' 외 ' + (n.recent.length - 1) + '건';
    return text;
  }

  function summaryOvertimeText(o) {
    if (!o) return null;
    var p = Number(o.pending) || 0;
    return p > 0 ? ('대기 중 ' + p + '건') : '대기 중인 신청 없음';
  }

  function renderSummary() {
    return; // 첫 화면 위 요약 띠는 '홈' 화면으로 옮겼다
    var box = $('todaySummary');
    var s = state.summary;
    if (!box || !s) return;
    var items = [];
    var att = summaryAttendanceText(s.attendance);
    if (att !== null) {
      items.push({ screen: 'attendance', label: '오늘 출근', value: att });
    }
    var noti = summaryNoticeText(s.notice);
    if (noti !== null) {
      items.push({ screen: 'notice', label: '최근 공지·요약', value: noti });
    }
    var ot = summaryOvertimeText(s.overtime);
    if (ot !== null) {
      items.push({ screen: 'overtime', label: '내 신청', value: ot });
    }
    if (!items.length) { box.classList.add('hidden'); box.innerHTML = ''; return; }

    var html = '<div class="ts-card">' +
      '<div class="ts-head"><span class="ts-title">오늘 내 요약 · ' + esc(koDate(s.today || todayKst())) + '</span>' +
      '<button type="button" class="link-btn inline-refresh" data-action="refresh-summary">새로고침</button></div>' +
      '<div class="ts-grid">';
    items.forEach(function (it) {
      html += '<button type="button" class="ts-item" data-action="nav" data-screen="' + esc(it.screen) + '">' +
        '<span class="ts-label">' + esc(it.label) + '</span>' +
        '<span class="ts-value">' + esc(it.value) + '</span>' +
        '<span class="ts-go">보기 ›</span></button>';
    });
    html += '</div></div>';
    box.innerHTML = html;
    box.classList.remove('hidden');
  }

  /** 예전 이름 그대로 둔다(각 화면이 처리 후 부름): 이제는 홈 데이터를 다음에 새로 받도록 표시한다. */
  function loadSummary() {
    state.homeAt = 0;
    if (state.activeKey === 'home' && views.home) views.home.onShow();
  }

  /** 홈 데이터가 maxAge(ms)보다 오래됐으면 새로 받는다. 바뀌었으면 true */
  var homeLoading = null;
  function refreshHomeIfStale(maxAge) {
    if (!state.token) return Promise.resolve(false);
    if (state.home && (Date.now() - state.homeAt) < Math.max(maxAge || 0, SEED_FRESH_MS)) return Promise.resolve(false);
    if (homeLoading) return homeLoading;
    var before = JSON.stringify(state.home || null);
    homeLoading = call('app.home', {}).then(function (res) {
      homeLoading = null;
      state.home = res.home; state.homeAt = Date.now();
      if (res.home && res.home.schedule) seedCache('schedule.month', { ym: res.home.schedule.ym }, res.home.schedule);
      if (res.home && res.home.inbox) setBell(res.home.inbox.unread);
      return JSON.stringify(state.home) !== before;
    }).catch(function () { homeLoading = null; return false; });
    return homeLoading;
  }

  /** 로딩 뼈대(회색 줄) */
  function skeleton(n) {
    var h = '<div class="skel" aria-label="불러오는 중">';
    for (var i = 0; i < (n || 3); i++) h += '<i></i>';
    return h + '</div>';
  }

  function hideAllScreens() {
    var screens = document.querySelectorAll('.screen');
    for (var i = 0; i < screens.length; i++) screens[i].classList.add('hidden');
  }

  function showLogin(message) {
    $('mainView').classList.add('hidden');
    $('bottomNav').classList.add('hidden');
    document.body.classList.remove('has-nav');
    var sum = $('todaySummary');
    if (sum) { sum.classList.add('hidden'); sum.innerHTML = ''; }
    hideAllScreens();
    $('loginView').classList.remove('hidden');
    $('loginError').textContent = message || '';
    $('loginPw').value = '';
    var sid = readSavedId();
    if ($('rememberId')) $('rememberId').checked = sid !== '';
    if (sid) $('loginId').value = sid;
  }

  /* ---------- 메뉴: 폰은 아래 탭바(4개 + 더보기), 태블릿은 아래 탭바(전체), PC는 왼쪽 메뉴 ---------- */
  var MENU_ICON = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    attendance: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    schedule: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    notice: '<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 004 0"/>',
    overtime: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>',
    project: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M3 15h18M8 5v4M16 5v4M8 15v4M16 15v4"/>',
    hr: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.3"/><path d="M5.5 16.5c.8-1.8 2-2.6 3.5-2.6s2.7.8 3.5 2.6M14.5 10h4M14.5 13.5h3"/>',
    consent: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0113 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    accounts: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4"/>',
    push: '<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 004 0"/><path d="M19 4.5l1.8-1.3M5 4.5L3.2 3.2"/>',
    leave: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M9 15l2 2 4-4"/>',
    more: '<circle cx="5.5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18.5" cy="12" r="1.6"/>'
  };
  var MENU_SHORT = { home: '홈', attendance: '출퇴근', schedule: '스케줄', notice: '공지', overtime: '근무승인', project: '프로젝트', hr: '인사카드', consent: '위치동의', accounts: '계정', push: '알림', leave: '연차' };
  /** 아래 탭바 칸 수: 메뉴가 6개 이하면 한 줄, 더 많으면 두 줄로 나눠 전부 보이게 (폰). 태블릿은 한 줄 전부. */
  function layoutNav() {
    var nav = $('bottomNav');
    if (!nav) return;
    var n = (state.menus || []).length;
    var wide = window.innerWidth >= 600; // 폴드 펼친 화면(약 700px)부터는 한 줄
    var cols = (wide || n <= 6) ? n : Math.ceil(n / 2);
    nav.style.setProperty('--nav-cols', String(Math.max(cols, 1)));
    document.body.classList.toggle('nav-2rows', !wide && n > 6);
  }
  window.addEventListener('resize', function () { layoutNav(); });
  function menuIcon(key) {
    return '<svg class="nav-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (MENU_ICON[key] || MENU_ICON.more) + '</svg>';
  }
  var PHONE_TABS = 99; // 더보기 없이 모든 메뉴를 탭바에 둔다

  function renderBottomNav() {
    var nav = $('bottomNav');
    state.menus = (state.menus || []).filter(function (m) { return !!$('screen-' + m.key) && !!views[m.key]; });
    if (!state.menus.length) {
      nav.classList.add('hidden');
      document.body.classList.remove('has-nav');
      nav.innerHTML = '';
      return;
    }
    var exists = false;
    state.menus.forEach(function (m) { if (m.key === state.activeKey) exists = true; });
    if (!exists) state.activeKey = state.menus[0].key;

    nav.classList.remove('hidden');
    document.body.classList.add('has-nav');
    var html = state.menus.map(function (m, i) {
      var active = m.key === state.activeKey;
      return '<button type="button" class="nav-btn' + (active ? ' active' : '') + (i >= PHONE_TABS ? ' nav-extra' : '') + '" data-action="nav" data-screen="' +
        esc(m.key) + '"' + (active ? ' aria-current="page"' : '') + ' title="' + esc(m.label) + '">' + menuIcon(m.key) +
        '<span class="nav-full">' + esc(m.label) + '</span><span class="nav-short">' + esc(MENU_SHORT[m.key] || m.label) + '</span></button>';
    }).join('');
    nav.innerHTML = html;
    layoutNav();
    renderMoreSheet();
  }

  function renderMoreSheet() {
    var box = $('moreMenus');
    if (!box) return;
    var extra = state.menus.slice(PHONE_TABS);
    box.innerHTML = extra.map(function (m) {
      return '<button type="button" class="more-item" data-action="nav" data-screen="' + esc(m.key) + '">' + menuIcon(m.key) + '<span>' + esc(m.label) + '</span></button>';
    }).join('');
    $('moreUser').textContent = state.user ? (state.user.name + ' · ' + state.user.role) : '';
  }
  function openMore() { renderMoreSheet(); renderPushUi(); $('moreSheet').classList.remove('hidden'); }
  function closeMore() { $('moreSheet').classList.add('hidden'); }

  function menuLabel(key) {
    for (var i = 0; i < (state.menus || []).length; i++) if (state.menus[i].key === key) return state.menus[i].label;
    return '';
  }

  function showScreen(key) {
    state.activeKey = key;
    closeMore();
    hideAllScreens();
    var target = $('screen-' + key);
    if (target) {
      target.classList.remove('hidden');
      target.classList.remove('screen-in'); void target.offsetWidth; target.classList.add('screen-in');
    }
    var ph = $('pageHead');
    if (ph) {
      ph.classList.toggle('hidden', key === 'home' || !menuLabel(key));
      $('pageTitle').textContent = menuLabel(key);
    }
    var btns = document.querySelectorAll('#bottomNav .nav-btn');
    var extraActive = false;
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-screen') === key;
      btns[i].classList.toggle('active', on);
      if (on) { btns[i].setAttribute('aria-current', 'page'); if (btns[i].classList.contains('nav-extra')) extraActive = true; }
      else btns[i].removeAttribute('aria-current');
    }
    var more = document.querySelector('#bottomNav .nav-more');
    if (more) more.classList.toggle('active-extra', extraActive);
    try { window.scrollTo(0, 0); } catch (e) {}
    var v = views[key];
    if (v && typeof v.onShow === 'function') {
      try { v.onShow(); } catch (e) { toast(e.message || '화면을 열지 못했습니다.', true); }
    }
  }

  function registerView(key, view) {
    views[key] = view;
  }

  /* ---------- 로그인·로그아웃 ---------- */
  function enterApp(res) {
    state.user = res.user;
    state.pwIsInitial = !!res.pwIsInitial;
    state.menus = res.menus || [];
    state.config = res.config || {};
    state.activeKey = '';
    state.summary = null;
    $('loginView').classList.add('hidden');
    $('mainView').classList.remove('hidden');
    $('userChip').textContent = state.user.name + ' · ' + state.user.role;
    $('profileName').textContent = state.user.name + ' 님';
    $('pwBanner').classList.toggle('hidden', !state.pwIsInitial);
    if (res.home) {
      state.home = res.home; state.homeAt = Date.now();
      setBell(res.home.inbox ? res.home.inbox.unread : 0);
      if (res.home.schedule) seedCache('schedule.month', { ym: res.home.schedule.ym }, res.home.schedule);
    }
    state.activeKey = 'home';
    renderBottomNav();
    showScreen(state.activeKey);
    if (res.consent) applyConsent(res.consent, true);
    else loadConsent(true);
    setTimeout(prefetchMenus, 1200);
    pollInbox();
    pushHello();
    var mv = $('mainView'), go = mv ? String(mv.getAttribute('data-go') || '') : '';
    if (go && go !== 'home' && menuLabel(go)) { mv.setAttribute('data-go', ''); showScreen(go); }
  }

  /* ---------- 알림함 (위쪽 종) ---------- */
  var inboxTimer = null;
  function setBell(n) {
    n = Number(n) || 0;
    state.inboxUnread = n;
    var b = $('bellBadge');
    if (!b) return;
    b.textContent = n > 99 ? '99+' : String(n);
    b.classList.toggle('hidden', n <= 0);
  }
  function pollInbox() {
    if (inboxTimer) clearInterval(inboxTimer);
    inboxTimer = setInterval(function () {
      if (!state.token || document.hidden) return;
      rawCall('inbox.count', {}).then(function (r) { setBell(r.unread); }).catch(function () {});
    }, 120000);
  }
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && state.token) rawCall('inbox.count', {}).then(function (r) { setBell(r.unread); }).catch(function () {});
  });
  function fmtInboxTime(t) { return String(t || '').replace(/^(\d{4})-(\d{2})-(\d{2}) (\d{2}:\d{2}).*$/, '$1-$2-$3 $4'); }
  function renderInbox(items) {
    var box = $('inboxList');
    if (!items.length) { box.innerHTML = '<div class="inbox-empty">받은 알림이 없습니다.</div>'; return; }
    box.innerHTML = items.map(function (x) {
      return '<button type="button" class="inbox-item' + (x.read ? '' : ' unread') + '" data-action="inbox-open" data-id="' + esc(x.id) + '" data-screen="' + esc(x.screen || '') + '">' +
        '<div class="ib-top">' + esc(x.title) + '</div>' +
        (x.body ? '<div class="ib-body">' + esc(x.body) + '</div>' : '') +
        '<div class="ib-time">' + esc(fmtInboxTime(x.at)) + (x.kind ? ' · ' + esc(x.kind) : '') + '</div></button>';
    }).join('');
  }
  function openInbox() {
    $('inboxPop').classList.remove('hidden');
    // 전에 받아 둔 목록이 있으면 바로 보여 주고, 새 목록은 뒤에서 받아 바꾼다
    if (state.inboxItems && state.inboxItems.length) renderInbox(state.inboxItems); else $('inboxList').innerHTML = skeleton(4);
    rawCall('inbox.list', {}).then(function (r) {
      state.inboxItems = r.items || [];
      setBell(r.unread);
      renderInbox(state.inboxItems);
    }).catch(function (err) { if (err.code !== 'AUTH') $('inboxList').innerHTML = '<div class="inbox-empty">' + esc(err.message) + '</div>'; });
  }
  function closeInbox() { $('inboxPop').classList.add('hidden'); }
  function inboxOpenItem(el) {
    var id = el.getAttribute('data-id'), scr = el.getAttribute('data-screen');
    var it = null;
    (state.inboxItems || []).forEach(function (x) { if (x.id === id) it = x; });
    if (it && !it.read) {
      // 서버가 읽음 처리를 확인한 뒤에 표시를 바꾼다(먼저 바꾸지 않음)
      rawCall('inbox.read', { id: id }).then(function (r) { it.read = true; setBell(r.unread); }).catch(function () {});
    }
    closeInbox();
    if (scr && menuLabel(scr)) showScreen(scr);
  }
  function inboxReadAll(btn) {
    // 서버가 확인한 뒤에 화면을 바꾼다. 누르는 동안은 버튼에 '처리 중' 표시
    if (btn) setBusy(btn, true, '처리 중…');
    rawCall('inbox.read', { all: true }).then(function (r) {
      if (btn) setBusy(btn, false);
      (state.inboxItems || []).forEach(function (x) { x.read = true; });
      renderInbox(state.inboxItems || []);
      setBell(r.unread);
    }).catch(function (err) {
      if (btn) setBusy(btn, false);
      if (err.code !== 'AUTH') toast(err.message, true);
    });
  }

  /* ---------- 푸시 알림: 입구 페이지(app.modamstudio.co.kr)의 서비스워커와 메시지로 주고받는다 ---------- */
  var PUSH_LATER_KEY = 'modam_push_later_v1';
  var pushSt = { state: null, src: null, origin: '', key: '' };
  function inEntryFrame() {
    if (window.MODAM_DIRECT) return true;   // 회사 주소에서 직접 연 화면: 같은 창 안의 알림 모듈과 주고받는다
    try { return window.top !== window.self; } catch (e) { return true; }
  }
  function pushPost(msg) {
    if (pushSt.src && pushSt.origin) { try { pushSt.src.postMessage(msg, pushSt.origin); return; } catch (e) {} }
    for (var i = 0; i < ENTRY_ORIGINS.length; i++) {
      try { window.top.postMessage(msg, ENTRY_ORIGINS[i]); } catch (e) {}
    }
  }
  function pushHello() {
    if (!inEntryFrame()) { pushSt.state = { supported: false, reason: 'direct' }; renderPushUi(); return; }
    var k = state.config && state.config.push ? state.config.push.publicKey : '';
    pushSt.key = k || '';
    if (!pushSt.key && state.token) {
      rawCall('push.key', {}).then(function (r) { pushSt.key = r.publicKey || ''; }).catch(function () {});
    }
    pushPost({ type: 'modam-push-hello' });
  }
  function laterUntil() { var v = 0; try { v = Number(localStorage.getItem(PUSH_LATER_KEY) || 0); } catch (e) {} return v; }
  function renderPushUi() {
    var s = pushSt.state, b = $('pushBanner'), link = $('pushMoreLink');
    var show = false, text = '', btn = true;
    if (s && state.user) {
      if (s.ios && !s.standalone && !s.supported) {
        text = '아이폰·아이패드는 Safari에서 [공유] → [홈 화면에 추가]로 설치한 앱에서만 알림을 받을 수 있습니다.'; btn = false;
        show = laterUntil() < Date.now();
      } else if (s.supported && s.permission === 'default' && !s.subscribed) {
        text = '공지·승인 결과 같은 회사 알림을 이 기기로 받으시겠습니까? 거절해도 앱은 그대로 쓸 수 있습니다.';
        show = laterUntil() < Date.now();
      }
    }
    if (b) {
      b.classList.toggle('hidden', !show);
      $('pushBannerText').textContent = text;
      $('pushBannerOn').classList.toggle('hidden', !btn);
    }
    if (link) {
      var st2 = '확인 중';
      if (!s) st2 = inEntryFrame() ? '확인 중' : '회사 앱 주소에서만';
      else if (s.reason === 'direct') st2 = '회사 앱 주소에서만';
      else if (!s.supported) st2 = (s.ios && !s.standalone) ? '홈 화면 앱에서만' : '이 브라우저 미지원';
      else if (s.permission === 'denied') st2 = '기기 설정에서 꺼짐';
      else st2 = s.subscribed ? '켜짐' : '꺼짐';
      link.innerHTML = '알림 받기 <span class="push-state">' + esc(st2) + '</span>';
    }
  }
  function pushTurnOn() {
    var s = pushSt.state;
    if (!s || !s.supported) {
      toast(s && s.ios && !s.standalone ? '아이폰·아이패드는 홈 화면에 추가한 앱에서만 알림을 받을 수 있습니다.' : '이 브라우저에서는 알림을 받을 수 없습니다.', true);
      return;
    }
    if (s.permission === 'denied') { toast('기기 설정에서 이 앱의 알림이 꺼져 있습니다. 설정에서 알림을 허용한 뒤 다시 시도하여 주십시오.', true); return; }
    if (!pushSt.key) { toast('알림 준비 중입니다. 잠시 후 다시 눌러 주십시오.', true); pushHello(); return; }
    pushPost({ type: 'modam-push-ask', key: pushSt.key });
  }
  function pushTurnOff() {
    var ep = pushSt.state && pushSt.state.endpoint;
    pushPost({ type: 'modam-push-off' });
    if (ep && state.token) call('push.unsubscribe', { endpoint: ep }).then(function (r) { toast(r.message || '알림을 껐습니다.'); }).catch(function () {});
  }
  window.addEventListener('message', function (ev) {
    if (ENTRY_ORIGINS.indexOf(ev.origin) < 0) return;
    var d = ev.data || {};
    if (!d || typeof d.type !== 'string' || d.type.indexOf('modam-') !== 0) return;
    pushSt.src = ev.source; pushSt.origin = ev.origin;
    if (d.type === 'modam-push-state') {
      var was = pushSt.state;
      pushSt.state = {
        supported: !!d.supported, permission: String(d.permission || ''), subscribed: !!d.subscribed,
        endpoint: typeof d.endpoint === 'string' ? d.endpoint : '', ios: !!d.ios, standalone: !!d.standalone
      };
      // 이미 켜진 기기는 로그인한 사람과 다시 연결(다른 사람이 같은 기기로 로그인한 경우 포함)
      if (pushSt.state.subscribed && pushSt.state.endpoint && state.token && (!was || !was.synced)) {
        pushSt.state.synced = true;
        rawCall('push.subscribe', { endpoint: pushSt.state.endpoint, device: String(d.device || '') }).catch(function () {});
      }
      renderPushUi();
    } else if (d.type === 'modam-push-sub') {
      if (!state.token || typeof d.endpoint !== 'string') return;
      call('push.subscribe', { endpoint: d.endpoint, device: String(d.device || '') }).then(function (r) {
        toast(r.message || '알림을 켰습니다.');
        if (pushSt.state) { pushSt.state.subscribed = true; pushSt.state.endpoint = d.endpoint; pushSt.state.permission = 'granted'; pushSt.state.synced = true; }
        renderPushUi();
      }).catch(function (err) { if (err.code !== 'AUTH') toast(err.message, true); });
    } else if (d.type === 'modam-push-error') {
      toast(String(d.message || '알림을 켜지 못했습니다.'), true);
    } else if (d.type === 'modam-go') {
      var key = String(d.screen || '');
      if (state.user && /^[a-z]+$/.test(key) && menuLabel(key)) showScreen(key);
    }
  });

  /** 자주 여는 메뉴 데이터를 미리 받아 둔다 (처음 열 때도 바로 보이게) */
  function prefetchMenus() {
    if (!state.token || !state.user) return;
    var admin = state.user.role === '관리자';
    var has = {};
    (state.menus || []).forEach(function (m) { has[m.key] = true; });
    if (has.notice) prefetch('notice.list', { kind: 'ALL' });
    if (has.project) prefetch(admin ? 'project.all' : 'project.myList', admin ? { status: 'ALL', stage: 'ALL', assignee: 'ALL' } : {});
    if (has.overtime) prefetch(admin ? 'overtime.dashboard' : 'overtime.myList', {});
    if (has.attendance && admin) prefetch('attendance.adminToday', {});
  }

  /* ---------- 위치정보 수집·이용 동의 ---------- */
  function renderConsentBanner() {
    var c = state.consent;
    $('consentBanner').classList.toggle('hidden', !c || c.agreed || c.needsAsk);
  }

  function applyConsent(res, autoOpen) {
    state.consent = res.status;
    state.consentNotice = res.notice;
    renderConsentBanner();
    if (autoOpen && state.consent && state.consent.needsAsk) openConsent();
    return state.consent;
  }

  function loadConsent(autoOpen) {
    return call('consent.status', {}).then(function (res) {
      applyConsent(res, autoOpen);
      if (state.activeKey === 'attendance' && views.attendance && typeof views.attendance.onShow === 'function') views.attendance.onShow();
      return state.consent;
    }).catch(function (err) {
      if (err.code !== 'AUTH') toast('위치정보 동의 상태를 불러오지 못했습니다: ' + err.message, true);
    });
  }

  function consentStateText(c) {
    if (!c || c.state === 'none') return '아직 선택하지 않았습니다.';
    if (c.state === 'outdated') return '동의 내용이 바뀌어 다시 선택이 필요합니다.';
    var when = c.at ? ' (' + c.at + ')' : '';
    if (c.state === 'agreed') return '현재 상태: 동의함' + when;
    if (c.state === 'withdrawn') return '현재 상태: 동의 철회함' + when;
    return '현재 상태: 동의하지 않음' + when;
  }

  function openConsent() {
    var n = state.consentNotice;
    if (!n) { loadConsent(false).then(function () { if (state.consentNotice) openConsent(); }); return; }
    var c = state.consent || {};
    $('consentTitle').textContent = n.title;
    $('consentVersion').textContent = '동의문 버전 ' + n.version;
    $('consentState').textContent = consentStateText(c);
    $('consentIntro').textContent = n.intro || '';
    $('consentItems').innerHTML = (n.items || []).map(function (it) {
      return '<li><b>' + esc(it.label) + '</b>' + esc(it.text) + '</li>';
    }).join('');
    $('consentCheckLabel').textContent = n.checkboxLabel;
    $('consentCheck').checked = false;
    $('consentError').textContent = '';
    var agreed = !!c.agreed;
    $('consentCheckRow').classList.toggle('hidden', agreed);
    if (agreed) {
      $('consentActions').innerHTML =
        '<button type="button" class="btn danger-outline" data-action="consent-withdraw">동의 철회</button>' +
        '<button type="button" class="btn" data-action="close-consent">닫기</button>';
    } else {
      $('consentActions').innerHTML =
        '<button type="button" class="btn primary" id="consentAgreeBtn" data-action="consent-agree" disabled>동의합니다</button>' +
        '<button type="button" class="btn" data-action="consent-decline">동의하지 않습니다</button>';
    }
    $('consentModal').classList.remove('hidden');
  }

  function closeConsent() {
    $('consentModal').classList.add('hidden');
  }

  function decideConsent(decision, btn) {
    var checked = $('consentCheck').checked === true;
    if (decision === '동의' && !checked) {
      $('consentError').textContent = '동의하려면 확인란에 체크하여 주십시오.';
      return;
    }
    setBusy(btn, true, '저장 중…');
    call('consent.decide', { decision: decision, checked: checked }).then(function (res) {
      state.consent = res.status;
      renderConsentBanner();
      closeConsent();
      toast(res.message || '저장했습니다.');
      // 지금 보고 있는 화면(출퇴근 등)을 새 상태로 다시 그린다
      var v = views[state.activeKey];
      if (v && typeof v.onShow === 'function') v.onShow();
    }).catch(function (err) {
      setBusy(btn, false);
      if (err.code !== 'AUTH') $('consentError').textContent = err.message;
    });
  }

  function doLogin(btn) {
    var id = koToQwerty(($('loginId').value || '').trim()).toLowerCase();
    var pw = $('loginPw').value || '';
    if (!id) { $('loginError').textContent = '아이디를 입력하여 주십시오.'; $('loginId').focus(); return; }
    if (!pw) { $('loginError').textContent = '비밀번호를 입력하여 주십시오.'; $('loginPw').focus(); return; }
    $('loginError').textContent = '';
    setBusy(btn, true, '확인 중…');
    gsRpc('auth.login', '', { id: id, pw: pw }).then(function (res) {
      setBusy(btn, false);
      if (!res || res.ok !== true) {
        $('loginError').textContent = (res && res.error) ? res.error : '로그인하지 못했습니다.';
        return;
      }
      state.token = res.token;
      try { localStorage.setItem(LS_TOKEN, res.token); } catch (e) {}
      var keepId = !!($('rememberId') && $('rememberId').checked);
      try { localStorage.setItem(LS_SAVED_ID, keepId ? id : ''); } catch (e) {}
      bridgeSid = keepId ? id : '';
      tellEntryPage(keepId ? id : '');
      $('loginPw').value = '';
      lastStart = res;
      enterApp(res);
      saveBootSoon();
    }).catch(function (err) {
      setBusy(btn, false);
      $('loginError').textContent = (err && err.message) ? err.message : '서버에 연결하지 못했습니다.';
    });
  }

  function doLogout() {
    var t = state.token;
    var ep = pushSt.state && pushSt.state.subscribed ? pushSt.state.endpoint : '';
    if (t && ep) { gsRpc('push.unsubscribe', t, { endpoint: ep }).catch(function () {}); pushPost({ type: 'modam-push-off' }); }
    clearSession();
    showLogin('');
    if (t) gsRpc('auth.logout', t, {}).catch(function () {});
  }

  /* ---------- 비밀번호 변경 창 ---------- */
  function openPwModal() {
    $('pwError').textContent = '';
    $('pwCur').value = '';
    $('pwNew').value = '';
    $('pwNew2').value = '';
    $('pwModal').classList.remove('hidden');
    setTimeout(function () { try { $('pwCur').focus(); } catch (e) {} }, 50);
  }
  function closePwModal() {
    $('pwModal').classList.add('hidden');
  }
  function savePw(btn) {
    var cur = $('pwCur').value;
    var n1 = $('pwNew').value;
    var n2 = $('pwNew2').value;
    var err = '';
    if (!cur) err = '현재 비밀번호를 입력하여 주십시오.';
    else if (n1.length < 8) err = '새 비밀번호는 8자 이상으로 설정하여 주십시오.';
    else if (n1 !== n2) err = '새 비밀번호가 서로 다릅니다.';
    else if (n1 === cur) err = '현재 비밀번호와 다른 비밀번호로 설정하여 주십시오.';
    if (err) { $('pwError').textContent = err; return; }
    setBusy(btn, true, '바꾸는 중…');
    call('auth.changePassword', { currentPw: cur, newPw: n1 }).then(function (res) {
      setBusy(btn, false);
      state.pwIsInitial = false;
      $('pwBanner').classList.add('hidden');
      closePwModal();
      toast(res.message || '비밀번호를 바꿨습니다.');
    }).catch(function (e2) {
      setBusy(btn, false);
      if (e2.code !== 'AUTH') $('pwError').textContent = e2.message || '바꾸지 못했습니다.';
    });
  }

  /* ---------- 로그인 폼 제출(브라우저 비밀번호 저장 기능이 인식하도록 form submit 사용) ---------- */
  document.addEventListener('submit', function (ev) {
    if (ev.target && ev.target.id === 'loginForm') {
      ev.preventDefault();
      var b = $('loginBtn');
      if (b && b.disabled) return;
      doLogin(b);
    }
  });

  /* ---------- 시작 ---------- */
  function start() {
    var lv = $('loginView');
    var fromServer = lv ? String(lv.getAttribute('data-savedid') || '') : '';
    if (validSid(fromServer)) bridgeSid = fromServer;
    try {
      google.script.url.getLocation(function (loc) {
        var v = loc && loc.parameter ? String(loc.parameter.savedid || '') : '';
        if (!validSid(v)) return;
        bridgeSid = v;
        var box = $('loginId');
        if (box && !box.value) {
          box.value = v;
          if ($('rememberId')) $('rememberId').checked = true;
        }
      });
    } catch (e) {}
    startSession();
  }
  /* ---------- 마지막 본 화면 (기기에 저장해 두고 다음에 열 때 먼저 띄움) ---------- */
  var lastStart = null, bootTimer = null;
  function loadBoot() {
    var b = null;
    try { b = JSON.parse(localStorage.getItem(LS_BOOT) || 'null'); } catch (e) { b = null; }
    if (!b || !b.start || !b.start.user || b.tokenTail !== String(state.token || '').slice(-8)) return null;
    if (Date.now() - (b.at || 0) > 14 * 86400000) return null;
    var now = Date.now();
    Object.keys(b.cache || {}).forEach(function (k) {
      var c = b.cache[k];
      if (c && c.res) rcache[k] = { at: now - 60000, res: c.res, json: JSON.stringify(c.res) };
    });
    lastStart = b.start;
    return b;
  }
  function saveBootSoon() {
    if (bootTimer) return;
    bootTimer = setTimeout(function () {
      bootTimer = null;
      if (!state.token || !lastStart || !state.user) return;
      var start = {};
      Object.keys(lastStart).forEach(function (k) { if (k !== 'token' && k !== 'ok') start[k] = lastStart[k]; });
      start.home = state.home || lastStart.home;
      var cache = {}, keys = Object.keys(rcache), n = 0;
      keys.sort(function (a, b) { return rcache[b].at - rcache[a].at; });
      keys.forEach(function (k) { if (n < 12) { cache[k] = { res: rcache[k].res }; n++; } });
      var data = JSON.stringify({ at: Date.now(), tokenTail: String(state.token).slice(-8), start: start, cache: cache });
      if (data.length > 1500000) data = JSON.stringify({ at: Date.now(), tokenTail: String(state.token).slice(-8), start: start, cache: {} });
      try { localStorage.setItem(LS_BOOT, data); } catch (e) {}
    }, 800);
  }
  /** 저장된 화면을 먼저 띄운 뒤 서버 최신값이 오면: 화면 이동 없이 값만 바꾼다 */
  function refreshFromStart(res) {
    state.user = res.user;
    state.pwIsInitial = !!res.pwIsInitial;
    state.menus = res.menus || [];
    state.config = res.config || {};
    $('userChip').textContent = state.user.name + ' · ' + state.user.role;
    $('profileName').textContent = state.user.name + ' 님';
    $('pwBanner').classList.toggle('hidden', !state.pwIsInitial);
    if (res.home) {
      state.home = res.home; state.homeAt = Date.now();
      setBell(res.home.inbox ? res.home.inbox.unread : 0);
      if (res.home.schedule) seedCache('schedule.month', { ym: res.home.schedule.ym }, res.home.schedule);
    }
    renderBottomNav();
    if (res.consent) applyConsent(res.consent, true);
    if (!menuLabel(state.activeKey) && state.activeKey !== 'home') showScreen('home');
    else if (state.activeKey === 'home' && views.home && typeof views.home.onShow === 'function') views.home.onShow();
  }

  /** 저장된 로그인으로 다시 열 때: 서버 답을 기다리는 동안 앱 틀과 회색 뼈대를 먼저 보여 준다 */
  function showBootSkeleton() {
    $('loginView').classList.add('hidden');
    $('mainView').classList.remove('hidden');
    var hs = $('screen-home');
    if (hs) { hs.classList.remove('hidden'); var b = $('hmBody'); if (b) b.innerHTML = skeleton(5); }
  }
  function startSession() {
    var saved = null;
    try { saved = localStorage.getItem(LS_TOKEN); } catch (e) {}
    if (!saved) { showLogin(''); return; }
    state.token = saved;
    var boot = loadBoot();
    if (boot) enterApp(boot.start, true); else showBootSkeleton();
    call('app.start', {}).then(function (res) {
      lastStart = res;
      if (boot && state.user) refreshFromStart(res); else enterApp(res);
      saveBootSoon();
    }).catch(function (err) {
      if (err.code === 'AUTH') return; // call() 이 이미 로그인 화면으로 돌림
      showLogin(err.message || '서버에 연결하지 못했습니다.');
    });
  }

  /* ---------- 공통 클릭·키 이벤트 ---------- */
  document.addEventListener('click', function (ev) {
    var el = findActionEl(ev.target);
    if (!el) {
      if (ev.target && ev.target.id === 'pwModal') closePwModal();
      if (ev.target && ev.target.id === 'moreSheet') closeMore();
      return;
    }
    var action = el.getAttribute('data-action');
    if (action === 'open-pw' || action === 'open-consent' || action === 'logout' || action === 'push-toggle') closeMore();
    if (action === 'push-on') { pushTurnOn(); return; }
    if (action === 'open-inbox') { openInbox(); return; }
    if (action === 'close-inbox') { closeInbox(); return; }
    if (action === 'inbox-readall') { inboxReadAll(el); return; }
    if (action === 'inbox-open') { inboxOpenItem(el); return; }
    if (action === 'push-later') { try { localStorage.setItem(PUSH_LATER_KEY, String(Date.now() + 7 * 86400000)); } catch (e) {} renderPushUi(); return; }
    if (action === 'push-toggle') {
      if (pushSt.state && pushSt.state.subscribed) pushTurnOff(); else pushTurnOn();
      return;
    }
    if (action === 'login') doLogin(el);
    else if (action === 'logout') doLogout();
    else if (action === 'open-pw') openPwModal();
    else if (action === 'close-pw') closePwModal();
    else if (action === 'save-pw') savePw(el);
    else if (action === 'open-consent') openConsent();
    else if (action === 'close-consent') closeConsent();
    else if (action === 'consent-agree') decideConsent('동의', el);
    else if (action === 'consent-decline') decideConsent('거부', el);
    else if (action === 'consent-withdraw') decideConsent('철회', el);
    else if (action === 'nav') {
      var targetKey = el.getAttribute('data-screen');
      if (!state.user) return;
      showScreen(targetKey);
    }
    else if (action === 'open-more') openMore();
    else if (action === 'close-more') closeMore();
    else if (action === 'refresh-summary') loadSummary();
  });

  document.addEventListener('change', function (ev) {
    if (ev.target && ev.target.id === 'consentCheck') {
      var b = $('consentAgreeBtn');
      if (b) b.disabled = !ev.target.checked;
      $('consentError').textContent = '';
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && !$('pwModal').classList.contains('hidden')) closePwModal();
    if (ev.key === 'Escape' && !$('moreSheet').classList.contains('hidden')) closeMore();
    // 로그인: Tab으로 아이디 → 비밀번호, Shift+Tab으로 비밀번호 → 아이디 (기기·브라우저마다 다르게 움직이지 않도록 직접 지정)
    if (ev.key === 'Tab' && ev.target && !ev.altKey && !ev.ctrlKey && !ev.metaKey) {
      if (ev.target.id === 'loginId' && !ev.shiftKey) { ev.preventDefault(); $('loginPw').focus(); return; }
      if (ev.target.id === 'loginPw' && ev.shiftKey) { ev.preventDefault(); $('loginId').focus(); return; }
    }
    if (ev.key === 'Enter') {
      var t = ev.target;
      if (!t) return;
      if (t.id === 'loginId' && !$('loginPw').value) {
        ev.preventDefault();
        $('loginPw').focus();
      } else if (t.id === 'pwNew2') {
        ev.preventDefault();
        savePw($('pwSaveBtn'));
      }
    }
  });

  window.ModamApp = {
    registerView: registerView,
    call: call,
    esc: esc,
    toast: toast,
    setBusy: setBusy,
    copyText: copyText,
    fmtDuration: fmtDuration,
    koDate: koDate,
    todayKst: todayKst,
    getUser: function () { return state.user; },
    getConfig: function () { return state.config; },
    openPasswordModal: openPwModal,
    getConsentStatus: function () { return state.consent; },
    refreshConsent: function () { return loadConsent(false); },
    openConsent: openConsent,
    loadSummary: loadSummary,
    getHome: function () { return state.home; },
    refreshHomeIfStale: refreshHomeIfStale,
    hasMenu: function (key) { return (state.menus || []).some(function (m) { return m.key === key; }); },
    activeKey: function () { return state.activeKey; },
    skeleton: skeleton,
    seedCache: seedCache,
    go: function (key) { showScreen(key); },
    pushState: function () { return pushSt.state; },
    pushTurnOn: pushTurnOn,
    start: start
  };
})();

;

(function () {
  'use strict';
  var app = window.ModamApp;
  function $(id) { return document.getElementById(id); }
  var root = $('screen-accounts');

  var st = { users: [], suggestedId: '', cred: null };

  function onShow() {
    // 다른 탭으로 갔다 오면 임시 비밀번호 표시는 지운다 (화면에 오래 남지 않게)
    st.cred = null;
    $('accName').value = '';
    $('accId').value = '';
    renderCred();
    $('accList').innerHTML = '<div class="skel" aria-label="불러오는 중"><i></i><i></i><i></i></div>';
    load();
  }

  function load() {
    return app.call('account.list', {}).then(function (res) {
      st.users = res.users || [];
      st.suggestedId = res.suggestedId || '';
      if (!$('accId').value) $('accId').value = st.suggestedId;
      renderList();
    }).catch(function (err) {
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function renderCred() {
    var box = $('accCred');
    if (!st.cred) { box.innerHTML = ''; return; }
    var c = st.cred;
    box.innerHTML = '<div class="card cred">' +
      '<div class="cred-title">' + app.esc(c.title) + '</div>' +
      '<div class="cred-row"><span class="cred-key">이름</span><span class="cred-val">' + app.esc(c.name) + '</span></div>' +
      '<div class="cred-row"><span class="cred-key">아이디</span><span class="cred-val">' + app.esc(c.id) + '</span></div>' +
      '<div class="cred-row"><span class="cred-key">임시 비밀번호</span><span class="cred-val">' + app.esc(c.password) + '</span></div>' +
      '<p class="hint-inline" style="margin-top:10px;">이 비밀번호는 지금 한 번만 보입니다. 직원에게 전달한 뒤 닫아 주십시오. 직원은 로그인 후 위의 「비밀번호」에서 바꿀 수 있습니다.</p>' +
      '<div class="panel-actions">' +
        '<button type="button" class="btn small primary" data-action="acc-copy">아이디·비밀번호 복사</button>' +
        '<button type="button" class="btn small" data-action="acc-dismiss">닫기</button>' +
      '</div></div>';
  }

  function renderList() {
    var box = $('accList');
    if (!st.users.length) {
      box.innerHTML = '<div class="empty">등록된 계정이 없습니다.</div>';
      return;
    }
    var me = app.getUser() || {};
    box.innerHTML = st.users.map(function (u) {
      var self = u.id === me.id;
      var active = !!u.active;
      var acts = '<button type="button" class="btn small" data-action="acc-reset" data-id="' + app.esc(u.id) +
        '" data-name="' + app.esc(u.name) + '">비밀번호 재발급</button>';
      if (!self) {
        if (active) {
          acts += '<button type="button" class="btn small danger-outline" data-action="acc-toggle" data-id="' + app.esc(u.id) +
            '" data-name="' + app.esc(u.name) + '" data-active="0">사용중지</button>';
        } else {
          acts += '<button type="button" class="btn small" data-action="acc-toggle" data-id="' + app.esc(u.id) +
            '" data-name="' + app.esc(u.name) + '" data-active="1">사용재개</button>';
        }
      }
      return '<div class="user-row">' +
        '<div class="user-main">' +
          '<div class="user-name">' + app.esc(u.name) + (self ? ' <span class="badge tag">나</span>' : '') + '</div>' +
          '<div class="user-id">' + app.esc(u.id) + ' · ' + app.esc(u.role) + ' · ' + (active ? '사용' : '중지') + '</div>' +
        '</div>' +
        '<div class="user-actions">' + acts + '</div>' +
      '</div>';
    }).join('');
  }

  function addUser(btn) {
    var name = ($('accName').value || '').trim();
    var id = ($('accId').value || '').trim().toLowerCase();
    if (!name) { app.toast('이름을 입력하여 주십시오.', true); $('accName').focus(); return; }
    app.setBusy(btn, true, '만드는 중…');
    app.call('account.create', { name: name, id: id }).then(function (res) {
      app.setBusy(btn, false);
      st.cred = { title: '계정을 만들었습니다', name: res.name, id: res.id, password: res.tempPassword };
      $('accName').value = '';
      $('accId').value = '';
      app.toast(res.message || '계정을 만들었습니다.');
      renderCred();
      return load();
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function resetPassword(id, name, btn) {
    app.setBusy(btn, true, '재발급 중…');
    app.call('account.resetPassword', { id: id }).then(function (res) {
      st.cred = { title: '임시 비밀번호를 새로 만들었습니다', name: res.name, id: res.id, password: res.tempPassword };
      app.toast('임시 비밀번호를 새로 만들었습니다.');
      renderCred();
      window.scrollTo(0, 0);
      return load();
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function toggleUser(id, name, makeActive, btn) {
    app.setBusy(btn, true, '처리 중…');
    app.call('account.setActive', { id: id, active: makeActive }).then(function (res) {
      app.toast(res.message || '변경했습니다.');
      return load();
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function copyCred() {
    if (!st.cred) return;
    var c = st.cred;
    var text = '모담 스튜디오\n아이디: ' + c.id + '\n임시 비밀번호: ' + c.password + '\n(첫 로그인 후 반드시 변경하여 주십시오)';
    app.copyText(text, function (ok) {
      app.toast(ok ? '복사했습니다.' : '복사하지 못했습니다. 길게 눌러 직접 복사하여 주십시오.', !ok);
    });
  }

  function findAction(node) {
    var el = node;
    while (el && el !== root) {
      if (el.getAttribute && el.getAttribute('data-action')) return el;
      el = el.parentNode;
    }
    return null;
  }

  root.addEventListener('click', function (ev) {
    var el = findAction(ev.target);
    if (!el) return;
    var action = el.getAttribute('data-action');
    var id = el.getAttribute('data-id');
    var name = el.getAttribute('data-name');
    if (action === 'acc-add') addUser(el);
    else if (action === 'acc-reset') resetPassword(id, name, el);
    else if (action === 'acc-toggle') toggleUser(id, name, el.getAttribute('data-active') === '1', el);
    else if (action === 'acc-copy') copyCred();
    else if (action === 'acc-dismiss') { st.cred = null; renderCred(); }
  });

  app.registerView('accounts', { onShow: onShow });
})();

;

(function () {
  'use strict';
  var app = window.ModamApp;
  function $(id) { return document.getElementById(id); }
  var root = $('screen-attendance');

  var st = {
    subtab: '',          // 'me' | 'today' | 'history' | 'settle' | 'settings'
    lastUser: '',        // 다른 계정으로 로그인하면 탭·상태를 초기화
    today: null,         // attendance.today 응답
    list: null,          // attendance.myList 응답
    myMonth: '',
    adminToday: null,    // attendance.adminToday 응답
    history: null,       // attendance.adminHistory 응답
    settings: null,      // 관리자 설정 화면의 현재 저장값
    settlement: null,    // attendance.settlement 응답
    settleMonth: '',
    historyMonth: '',
    historyUser: 'ALL',
    historyFlag: 'ALL',
    fallback: null,      // null | 'in' | 'out'
    forceManual: false,  // 서버가 '위치정보 미동의'로 GPS 기록을 거절했을 때
    external: null,      // null | 'in' | 'out' — 외부 근무(촬영·출장·기타) 입력 패널
    againForm: false,    // 다시 출근 사유 입력 중
    again: null,         // { reason } — 사유를 적고 다시 출근 기록 단계
    busy: false
  };

  function user() { return app.getUser(); }
  function isAdmin() { return !!user() && user().role === '관리자'; }

  /* ---------- 화면 열기 ---------- */
  function onShow() {
    var u = user();
    if (!u) return;
    if (st.lastUser !== u.id) {
      st.lastUser = u.id;
      st.subtab = '';
      st.today = null; st.list = null; st.adminToday = null; st.history = null;
      st.settlement = null; st.settings = null;
      st.myMonth = ''; st.historyMonth = ''; st.historyUser = 'ALL'; st.historyFlag = 'ALL'; st.settleMonth = '';
      st.openComments = {};
    }
    st.fallback = null;
    st.forceManual = false;
    st.external = null;
    st.againForm = false; st.again = null;
    if (isAdmin()) {
      $('atSubtabs').classList.remove('hidden');
      if (st.subtab !== 'me' && st.subtab !== 'today' && st.subtab !== 'history' && st.subtab !== 'settle' && st.subtab !== 'settings') {
        st.subtab = 'today';
      }
      renderSubtabs();
      openSubtab();
    } else {
      $('atSubtabs').classList.add('hidden');
      st.subtab = 'me';
      loadMe();
    }
  }

  function subTabBtn(key, label) {
    var active = st.subtab === key;
    return '<button type="button" role="tab" aria-selected="' + active + '" class="subtab-btn' +
      (active ? ' active' : '') + '" data-action="at-subtab" data-subtab="' + key + '">' + label + '</button>';
  }

  function renderSubtabs() {
    $('atSubtabs').innerHTML =
      subTabBtn('me', '내 출퇴근') +
      subTabBtn('today', '오늘 현황') +
      subTabBtn('history', '전체 이력') +
      subTabBtn('settle', '월말 정산') +
      subTabBtn('settings', '사무실 설정');
  }

  function openSubtab() {
    if (st.subtab === 'me') loadMe();
    else if (st.subtab === 'today') loadAdminToday();
    else if (st.subtab === 'history') loadHistory();
    else if (st.subtab === 'settle') loadSettlement();
    else if (st.subtab === 'settings') loadSettings();
  }

  /* ---------- 공통: 위치 가져오기 ---------- */
  function geoError(code) {
    var msg;
    if (code === 1) msg = '위치 권한이 거부되었습니다. 브라우저 설정에서 위치 권한을 허용하여 주십시오.';
    else if (code === 2) msg = '현재 위치를 확인할 수 없습니다. GPS·위치 서비스가 켜져 있는지 확인하여 주십시오.';
    else if (code === 3) msg = '위치 확인 시간이 초과되었습니다(10초). 창가나 밖에서 다시 시도하여 주십시오.';
    else msg = '위치를 가져오지 못했습니다.';
    return { isGeo: true, code: code, message: msg };
  }

  function getPosition() {
    return new Promise(function (resolve, reject) {
      try {
        if (!navigator.geolocation || typeof navigator.geolocation.getCurrentPosition !== 'function') {
          reject({ isGeo: true, code: -1, message: '이 브라우저에서는 위치 기능을 쓸 수 없습니다. 위치 없이 기록하여 주십시오.' });
          return;
        }
        navigator.geolocation.getCurrentPosition(function (pos) {
          var c = (pos && pos.coords) ? pos.coords : {};
          if (typeof c.latitude !== 'number' || typeof c.longitude !== 'number') {
            reject({ isGeo: true, code: -1, message: '위치 값을 읽지 못했습니다.' });
            return;
          }
          resolve({
            lat: c.latitude,
            lng: c.longitude,
            accuracy: (typeof c.accuracy === 'number' ? c.accuracy : '')
          });
        }, function (err) {
          reject(geoError(err && typeof err.code === 'number' ? err.code : -1));
        }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 });
      } catch (e) {
        reject({ isGeo: true, code: -1, message: '위치 기능을 쓰다 문제가 생겼습니다: ' + (e && e.message ? e.message : e) });
      }
    });
  }

  /* ---------- 표시 도우미 ---------- */
  function verdictText(v, dist) {
    if (!v) return '';
    if (v === '사무실' && dist !== '' && dist !== undefined && dist !== null) return '사무실 (' + dist + ' m)';
    return v;
  }

  function verdictBadge(v, dist) {
    if (!v) return '';
    var text = verdictText(v, dist);
    if (v.indexOf('반경외') === 0) return '<span class="badge at-warn">' + app.esc(text) + '</span>';
    if (v === '위치미수집') return '<span class="badge at-flag">' + app.esc(text) + '</span>';
    if (v === '사무실미설정') return '<span class="badge at-warn">' + app.esc(text) + '</span>';
    if (v === '사무실') return '<span class="badge ok">' + app.esc(text) + '</span>';
    if (v === '외부근무') return '<span class="badge pending">' + app.esc(text) + '</span>';
    return '<span class="badge tag">' + app.esc(text) + '</span>';
  }

  function statusBadge(s) {
    if (s === '퇴근완료') return '<span class="badge ok">퇴근완료</span>';
    if (s === '근무중') return '<span class="badge pending">근무중</span>';
    if (s === '미출근') return '<span class="badge tag">미출근</span>';
    return '<span class="badge tag">' + app.esc(s || '-') + '</span>';
  }

  /* ---------- 내 출퇴근 (직원·관리자 공통) ---------- */
  function loadMe() {
    $('atView').innerHTML = '<div class="skel" aria-label="불러오는 중"><i></i><i></i><i></i></div>';
    return app.call('attendance.today', {}).then(function (res) {
      st.today = res;
      return app.call('attendance.myList', { month: st.myMonth || '' });
    }).then(function (listRes) {
      st.list = listRes;
      if (st.subtab === 'me') renderMe();
    }).catch(function (err) {
      if (err.code !== 'AUTH') {
        app.toast(err.message, true);
        if (st.subtab === 'me') $('atView').innerHTML = '<div class="empty">출퇴근 정보를 불러오지 못했습니다.<br>' + app.esc(err.message || '') + '</div>';
      }
    });
  }

  function renderMe() {
    var t = st.today;
    if (!t) return;
    var html = '';
    if (!t.settings.officeConfigured) {
      html += '<div class="card at-notice-card">사무실 위치가 아직 설정되지 않았습니다. 관리자가 사무실 좌표를 저장하기 전까지는 위치 판정 없이 기록됩니다.</div>';
    }
    html += clockCardHtml(t);
    if (t.overtimeNote) html += '<div class="at-oneline" id="atOvertimeNote">' + app.esc(t.overtimeNote) + '</div>';
    html += myHistoryHtml();
    $('atView').innerHTML = html;
  }

  /** 위치정보 동의를 하지 않은(또는 철회한) 계정이면 GPS를 아예 쓰지 않고 수기 신청만 보여 준다. */
  function manualOnly() {
    if (st.forceManual) return true;
    return !!(app.getConsentStatus && app.getConsentStatus() && app.getConsentStatus().agreed === false);
  }

  /** 하루 구간 목록 (다시 출근이 있었던 날) */
  function segListHtml(group, skipOpen) {
    if (!group || !group.segments || group.count < 2) return '';
    var h = '<ul class="at-segs">';
    group.segments.forEach(function (r) {
      h += '<li><b>' + (r.segment || 1) + '회차</b><span>' + app.esc(r.checkIn || '-') + ' ~ ' + app.esc(r.checkOut || '근무중') +
        (r.otAppId ? ' <span class="badge tag">연장 신청 ' + app.esc(r.otAppId.split(',').length) + '건</span>' : '') + '</span>' +
        '<em>' + (r.workedMinutes ? app.esc(app.fmtDuration(r.workedMinutes)) : '') + '</em></li>';
    });
    h += '</ul><div class="at-seg-total"><span>오늘 합계</span><span>' + app.esc(app.fmtDuration(group.totalMinutes || 0)) + '</span></div>';
    return h;
  }

  /** 다시 출근 단계의 출근 버튼들 (출근 전 화면과 같은 방식: GPS / 위치 미수집 / 외부근무 / 수기) */
  function checkInControlsHtml(t, manual, again) {
    var h = '';
    var label = again ? '다시 출근 등록' : '출근 등록';
    if (st.external === 'in') {
      h += externalPanelHtml('in');
    } else if (manual) {
      h += fallbackPanelHtml('in', true) + externalLinkHtml('in');
    } else if (st.fallback === 'in') {
      h += fallbackPanelHtml('in');
    } else {
      h += '<button type="button" class="btn primary block at-big-btn" id="atClockInBtn" data-action="at-clock-in">' + label + '</button>';
      h += '<p class="hint-inline at-clock-hint">버튼을 누르면 현재 위치로 사무실 반경 안인지 확인합니다. (허용 반경 ' + app.esc(String(t.settings.radiusM)) + 'm)</p>';
      h += externalLinkHtml('in');
    }
    return h;
  }

  function againExtra(mode) {
    return (mode === 'in' && st.again) ? { again: true, againReason: st.again.reason } : {};
  }
  function withAgain(mode, obj) {
    var x = againExtra(mode);
    Object.keys(x).forEach(function (k) { obj[k] = x[k]; });
    return obj;
  }

  function clockCardHtml(t) {
    var open = t.open, done = t.todayDone;
    var manual = manualOnly();
    var h = '<div class="card at-today-card">';
    h += '<div class="at-today-date">오늘 · ' + app.esc(app.koDate(t.today)) + '</div>';

    if (open) {
      var carry = open.workDate !== t.today;
      var segLabel = (open.segment > 1) ? open.segment + '회차 ' : '';
      h += '<div class="item-head"><div class="item-title">' + (carry ? app.esc(app.koDate(open.workDate)) + ' 출근 · ' : '') + segLabel + '근무중</div>' +
        '<div class="badges">' + statusBadge('근무중') + '</div></div>';
      h += '<div class="item-times">출근 ' + app.esc(open.checkIn) + ' ' + verdictBadge(open.inVerdict, open.inDist) + '</div>';
      if (open.memo) h += '<div class="memo">' + app.esc(open.memo) + '</div>';
      if (st.external === 'out') {
        h += externalPanelHtml('out');
      } else if (manual) {
        h += fallbackPanelHtml('out', true) + externalLinkHtml('out');
      } else if (st.fallback === 'out') {
        h += fallbackPanelHtml('out');
      } else {
        h += '<button type="button" class="btn primary block at-big-btn" id="atClockOutBtn" data-action="at-clock-out">퇴근 등록</button>';
        h += '<p class="hint-inline at-clock-hint">버튼을 누르면 현재 위치로 사무실 반경 안인지 확인합니다. (허용 반경 ' + app.esc(String(t.settings.radiusM)) + 'm)</p>';
        h += externalLinkHtml('out');
      }
      if (!carry) h += segListHtml(t.todayGroup);
    } else if (done) {
      var multi = t.todayGroup && t.todayGroup.count > 1;
      h += '<div class="item-head"><div class="item-title">오늘 퇴근 완료</div>' +
        '<div class="badges">' + statusBadge('퇴근완료') + '</div></div>';
      if (multi) {
        h += segListHtml(t.todayGroup);
      } else {
        h += '<div class="item-times">출근 ' + app.esc(done.checkIn) + ' ' + verdictBadge(done.inVerdict, done.inDist) +
          '<br>퇴근 ' + app.esc(done.checkOut) + ' ' + verdictBadge(done.outVerdict, done.outDist) + '</div>';
        if (done.workedMinutes) h += '<div class="item-dur">근무시간 ' + app.esc(app.fmtDuration(done.workedMinutes)) + '</div>';
        if (done.memo) h += '<div class="memo">' + app.esc(done.memo) + '</div>';
      }
      if (st.again) {
        h += '<div class="panel at-fallback"><p class="panel-note">다시 출근 사유: <b>' + app.esc(st.again.reason) + '</b><br>' +
          '기록한 뒤 퇴근하면 정규 근무시간 밖의 시간은 연장근무로 관리자 승인 대기에 올라갑니다. 오늘 사전 승인된 연장근무가 있으면 그 시작·종료로도 함께 기록됩니다.</p>' +
          '<div class="panel-actions"><button type="button" class="btn" data-action="at-again-cancel">취소</button></div></div>';
        h += checkInControlsHtml(t, manual, true);
      } else if (st.againForm) {
        h += '<div class="panel at-fallback">' +
          '<p class="panel-note">퇴근한 뒤 업무 때문에 다시 나온 경우에 씁니다. 출근·퇴근 위치는 처음 출근과 같은 방식으로 기록됩니다.</p>' +
          '<div class="field"><label for="atAgainReason">다시 출근 사유 (필수)</label>' +
          '<input type="text" class="input" id="atAgainReason" maxlength="120" placeholder="예) 촬영 장비 반납 / 급한 수정 작업" autocomplete="off"></div>' +
          '<div class="panel-actions"><button type="button" class="btn primary" data-action="at-again-next">다음</button>' +
          '<button type="button" class="btn" data-action="at-again-cancel">취소</button></div></div>';
      } else {
        h += '<button type="button" class="btn block at-again-btn" data-action="at-again">다시 출근 (퇴근 후 업무 복귀)</button>';
        h += '<p class="hint-inline at-clock-hint">퇴근 후 다시 일하게 되면 눌러 주십시오. 구간별로 따로 기록되고 하루 합계에 더해집니다.</p>';
      }
    } else {
      h += '<div class="item-head"><div class="item-title">아직 출근 전</div>' +
        '<div class="badges"><span class="badge tag">출근 전</span></div></div>';
      if (st.external === 'in') {
        h += externalPanelHtml('in');
      } else if (manual) {
        h += fallbackPanelHtml('in', true) + externalLinkHtml('in');
      } else if (st.fallback === 'in') {
        h += fallbackPanelHtml('in');
      } else {
        h += '<button type="button" class="btn primary block at-big-btn" id="atClockInBtn" data-action="at-clock-in">출근 등록</button>';
        h += '<p class="hint-inline at-clock-hint">버튼을 누르면 현재 위치로 사무실 반경 안인지 확인합니다. (허용 반경 ' + app.esc(String(t.settings.radiusM)) + 'm)</p>';
        h += externalLinkHtml('in');
      }
    }
    h += '</div>';
    return h;
  }

  /* ---------- 외부 근무(촬영·출장·기타): 위치 없이 종류·사유만 기록 ---------- */
  var EXT_TYPES = ['촬영', '출장', '기타'];
  function externalLinkHtml(mode) {
    var word = mode === 'out' ? '퇴근' : '출근';
    return '<button type="button" class="btn block" data-action="at-external" data-mode="' + mode + '">외부근무 ' + word + ' 등록 (촬영·출장·기타)</button>';
  }
  function externalPanelHtml(mode) {
    var word = mode === 'out' ? '퇴근' : '출근';
    var h = '<div class="panel at-fallback">';
    h += '<p class="panel-note">촬영·출장처럼 사무실 밖에서 일한 날은 위치를 수집하지 않고 종류와 사유만 남깁니다. 관리자가 확인해 근무시간으로 인정합니다.</p>';
    h += '<div class="field"><label for="atExtType">외부근무 유형</label><select class="input" id="atExtType">' +
      EXT_TYPES.map(function (t) { return '<option value="' + t + '">' + t + '</option>'; }).join('') + '</select></div>';
    h += '<div class="field"><label for="atExtReason">사유·비고 (필수 — 기타 선택 시 근무 내용을 기재하여 주십시오)</label>' +
      '<input type="text" class="input" id="atExtReason" maxlength="120" placeholder="예) ○○초 졸업식 촬영 / ○○시청 미팅" autocomplete="off"></div>';
    h += '<div class="panel-actions">' +
      '<button type="button" class="btn primary" data-action="at-external-submit" data-mode="' + mode + '">외부근무 ' + word + ' 등록</button>' +
      '<button type="button" class="btn" data-action="at-external-cancel">취소</button></div>';
    h += '</div>';
    return h;
  }
  function submitExternal(mode, btn) {
    var type = $('atExtType') ? $('atExtType').value : '';
    var reason = ($('atExtReason') && $('atExtReason').value ? $('atExtReason').value : '').trim();
    if (!reason) { app.toast('사유를 입력하여 주십시오.', true); if ($('atExtReason')) $('atExtReason').focus(); return; }
    var action = mode === 'out' ? 'attendance.checkOut' : 'attendance.checkIn';
    app.setBusy(btn, true, '기록 중…');
    app.call(action, withAgain(mode, { noLocation: true, external: true, externalType: type, reason: reason })).then(function (res) {
      st.external = null; st.fallback = null; st.again = null; st.againForm = false;
      app.toast(res.message || '등록되었습니다.');
      return loadMe();
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function fallbackPanelHtml(mode, manual) {
    var word = mode === 'out' ? '퇴근' : '출근';
    if (manual) {
      var m = '<div class="panel at-fallback">';
      m += '<p class="panel-note">위치정보 수집·이용에 동의하지 않은 계정이라 위치는 수집하지 않습니다. 사유를 적고 「수기 ' + word + ' 등록」을 누르면 시각만 기록되고, 관리자가 이력에서 확인합니다.</p>';
      m += '<div class="field"><label for="atFallbackReason">사유 (필수)</label>' +
        '<input type="text" class="input" id="atFallbackReason" maxlength="120" placeholder="예) 위치정보 미동의 · 사무실 출근" autocomplete="off"></div>';
      m += '<div class="panel-actions">' +
        '<button type="button" class="btn primary" data-action="at-fallback-submit" data-mode="' + mode + '">수기 ' + word + ' 등록</button>' +
        '<button type="button" class="btn" data-action="at-open-consent">위치정보 수집 동의</button>' +
        '</div>';
      m += '</div>';
      return m;
    }
    var gpsRequired = !!(st.today && st.today.settings && st.today.settings.gpsRequired);
    var h = '<div class="panel at-fallback">';
    h += '<p class="panel-note">위치를 가져오지 못했습니다. ' + word + ' 기록을 멈추지 않으려면 사유를 적고 「위치 미수집 ' + word + ' 등록」을 눌러 주십시오. 판정은 「위치미수집」으로 남습니다.</p>';
    if (gpsRequired) {
      h += '<p class="panel-note at-strong-warn">관리자가 GPS 수집을 필수로 설정해 두어 위치 없이 기록할 수 없습니다. 위치 권한을 허용한 뒤 다시 시도하여 주십시오.</p>';
      h += '<div class="panel-actions"><button type="button" class="btn" data-action="at-fallback-cancel">닫기</button></div>';
    } else {
      h += '<div class="field"><label for="atFallbackReason">사유 (필수)</label>' +
        '<input type="text" class="input" id="atFallbackReason" maxlength="120" placeholder="예) 실내라 GPS가 잡히지 않음" autocomplete="off"></div>';
      h += '<div class="panel-actions">' +
        '<button type="button" class="btn primary" data-action="at-fallback-submit" data-mode="' + mode + '">위치 미수집 ' + word + ' 등록</button>' +
        '<button type="button" class="btn" data-action="at-fallback-cancel">취소</button>' +
        '</div>';
    }
    h += '</div>';
    return h;
  }

  function startClock(mode) {
    if (st.busy) return;
    var isOut = mode === 'out';
    var action = isOut ? 'attendance.checkOut' : 'attendance.checkIn';
    var btn = $(isOut ? 'atClockOutBtn' : 'atClockInBtn');
    // 동의 상태를 아직 모르면 위치를 묻기 전에 먼저 확인한다 (미동의 계정의 위치는 브라우저에서도 받지 않음)
    if (app.getConsentStatus && !app.getConsentStatus() && app.refreshConsent) {
      var p = app.refreshConsent();
      if (p && p.then) { p.then(function (c) { if (c) startClock(mode); }); return; }
    }
    if (manualOnly()) { st.fallback = mode; renderMe(); return; }
    st.busy = true;
    app.setBusy(btn, true, '위치 확인 중…');
    getPosition().then(function (pos) {
      return app.call(action, withAgain(mode, { lat: pos.lat, lng: pos.lng, accuracy: pos.accuracy }));
    }).then(function (res) {
      st.busy = false;
      st.fallback = null;
      if (!isOut) { st.again = null; st.againForm = false; }
      app.toast(res.message || (isOut ? '퇴근이 등록되었습니다.' : '출근이 등록되었습니다.'));
      return loadMe();
    }).catch(function (err) {
      st.busy = false;
      if (err && err.code === 'AUTH') return;
      if (err && err.isGeo) {
        app.toast(err.message, true);
        // 설정이 '필수'여도 안내 패널은 보여 준다(버튼만 없다).
        st.fallback = mode;
        renderMe();
        return;
      }
      app.setBusy(btn, false);
      app.toast((err && err.message) ? err.message : '기록하지 못했습니다.', true);
      if (err && err.code === 'CONSENT') {
        st.forceManual = true;
        if (app.refreshConsent) app.refreshConsent();
        renderMe();
        return;
      }
      if (err && (err.code === 'VALIDATION')) return loadMe();
    });
  }

  function submitFallback(mode, btn) {
    var reason = ($('atFallbackReason') && $('atFallbackReason').value ? $('atFallbackReason').value : '').trim();
    if (!reason) {
      app.toast('사유를 입력하여 주십시오.', true);
      if ($('atFallbackReason')) $('atFallbackReason').focus();
      return;
    }
    var action = mode === 'out' ? 'attendance.checkOut' : 'attendance.checkIn';
    app.setBusy(btn, true, '기록 중…');
    app.call(action, withAgain(mode, { noLocation: true, reason: reason })).then(function (res) {
      st.fallback = null;
      if (mode === 'in') { st.again = null; st.againForm = false; }
      app.toast(res.message || '등록되었습니다.');
      return loadMe();
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function myMonthOptions(months) {
    var cur = st.myMonth || '';
    var list = (months || []).slice();
    var html = '<option value=""' + (cur === '' ? ' selected' : '') + '>최근 30일</option>';
    html += list.map(function (m) {
      var label = /^\d{4}-\d{2}$/.test(m) ? (m.substring(0, 4) + '년 ' + m.substring(5, 7) + '월') : m;
      return '<option value="' + app.esc(m) + '"' + (m === cur ? ' selected' : '') + '>' + app.esc(label) + '</option>';
    }).join('');
    return html;
  }

  function myHistoryHtml() {
    var res = st.list || { items: [], months: [] };
    var h = '<div class="at-sec-head"><h3 class="sec-title">내 출퇴근 이력</h3>' +
      '<select class="input" id="atMyMonth" aria-label="기간 선택">' + myMonthOptions(res.months) + '</select></div>';
    if (!res.items || !res.items.length) {
      h += '<div class="empty">표시할 출퇴근 기록이 없습니다.<br>출근할 때 [출근 등록]을 눌러 주십시오.</div>';
      return h;
    }
    h += '<div class="list-grid">';
    res.items.forEach(function (r) { h += recordCardHtml(r, false); });
    h += '</div>';
    return h;
  }

  function recordCardHtml(r, showName) {
    var badges = statusBadge(r.status) + (r.segment > 1 ? ' <span class="badge tag">' + r.segment + '회차</span>' : '');
    var title = (showName ? app.esc(r.name) + ' · ' : '') + app.esc(app.koDate(r.workDate));
    var lines = [];
    lines.push('출근 ' + app.esc(r.checkIn || '-') + (r.inVerdict ? ' · ' + verdictBadge(r.inVerdict, r.inDist) : ''));
    if (r.checkOut) {
      lines.push('퇴근 ' + app.esc(r.checkOut) + (r.outVerdict ? ' · ' + verdictBadge(r.outVerdict, r.outDist) : ''));
    } else {
      lines.push('<span class="at-muted">퇴근 미기록</span>');
    }
    var timeHtml = '<div class="item-times">' + lines.join('<br>') +
      (r.workedMinutes ? '<br><span class="item-dur">근무시간 ' + app.esc(app.fmtDuration(r.workedMinutes)) + '</span>' : '') + '</div>';

    var meta = [];
    if (r.inAcc !== '' && r.inAcc !== undefined) meta.push('<div><dt>출근정확도</dt><dd>±' + app.esc(String(r.inAcc)) + ' m</dd></div>');
    if (r.outAcc !== '' && r.outAcc !== undefined) meta.push('<div><dt>퇴근정확도</dt><dd>±' + app.esc(String(r.outAcc)) + ' m</dd></div>');
    if (r.otAppId) meta.push('<div><dt>연장 신청</dt><dd>' + app.esc(r.otAppId.replace(/,/g, ', ')) + '</dd></div>');
    var memo = r.memo ? '<div class="memo">' + app.esc(r.memo) + '</div>' : '';

    return '<article class="item' + (r.flagged ? ' at-flag-card' : '') + '" data-id="' + app.esc(r.id) + '">' +
      '<div class="item-head"><div class="item-title">' + title + '</div><div class="badges">' + badges + '</div></div>' +
      timeHtml +
      (meta.length ? '<dl class="meta">' + meta.join('') + '</dl>' : '') +
      memo +
      '</article>';
  }

  /* ---------- 관리자: 오늘 현황 ---------- */
  function loadAdminToday() {
    $('atView').innerHTML = '<div class="skel" aria-label="불러오는 중"><i></i><i></i><i></i></div>';
    return app.call('attendance.adminToday', {}).then(function (res) {
      st.adminToday = res;
      st.settings = res.settings;
      if (st.subtab === 'today') renderAdminToday();
    }).catch(function (err) {
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function renderAdminToday() {
    var d = st.adminToday;
    if (!d) return;
    var c = d.counts || {};
    var html = '<div class="stats">' +
      '<div class="stat-card"><div class="stat-label">근무중</div><div class="stat-main"><span class="stat-value">' + (c.working || 0) + '</span><span class="stat-unit">명</span></div></div>' +
      '<div class="stat-card"><div class="stat-label">퇴근완료</div><div class="stat-main"><span class="stat-value">' + (c.done || 0) + '</span><span class="stat-unit">명</span></div></div>' +
      '<div class="stat-card"><div class="stat-label">확인 필요</div><div class="stat-main"><span class="stat-value">' + (c.flagged || 0) + '</span><span class="stat-unit">건</span></div></div>' +
      '</div>' +
      '<div class="at-stats-note-row"><span>' + app.esc(app.koDate(d.today)) + ' · 총 ' + (c.total || 0) + '명 · 미출근 ' + (c.none || 0) + '명</span>' +
      '<button type="button" class="link-btn inline-refresh" data-action="at-refresh">새로고침</button></div>';

    if (!d.settings || !d.settings.officeConfigured) {
      html += '<div class="card at-notice-card">사무실 위치가 아직 설정되지 않았습니다. [사무실 설정] 탭에서 [현재 내 위치로 사무실 좌표 채우기] 후 [설정 저장]을 눌러 주십시오.</div>';
    }
    if (d.overtimeNote) {
      html += '<div class="at-oneline">' + app.esc(d.overtimeNote) + '</div>';
    }
    if (!d.roster || !d.roster.length) {
      html += '<div class="empty">표시할 직원이 없습니다.</div>';
      return ($('atView').innerHTML = html);
    }
    html += '<div class="list-grid">';
    d.roster.forEach(function (x) { html += rosterCardHtml(x); });
    html += '</div>';
    $('atView').innerHTML = html;
  }

  function rosterCardHtml(x) {
    var badges = statusBadge(x.status);
    var title = app.esc(x.name) + ' <span class="at-muted" style="font-weight:500;font-size:13px;">' + app.esc(x.userId) + '</span>';
    if (!x.record) {
      return '<article class="item" data-id="' + app.esc(x.userId) + '">' +
        '<div class="item-head"><div class="item-title">' + title + '</div><div class="badges">' + badges + '</div></div>' +
        '<p class="at-roster-empty">오늘 출근 기록이 없습니다.</p></article>';
    }
    var r = x.record;
    var lines = [];
    lines.push('출근 ' + app.esc(r.checkIn || '-') + (r.inVerdict ? ' · ' + verdictBadge(r.inVerdict, r.inDist) : ''));
    if (r.checkOut) lines.push('퇴근 ' + app.esc(r.checkOut) + (r.outVerdict ? ' · ' + verdictBadge(r.outVerdict, r.outDist) : ''));
    else lines.push('<span class="at-muted">퇴근 미기록</span>');
    var timeHtml = '<div class="item-times">' + lines.join('<br>') +
      (r.workedMinutes ? '<br><span class="item-dur">근무시간 ' + app.esc(app.fmtDuration(r.workedMinutes)) + '</span>' : '') + '</div>';
    var extra = '';
    if (x.carryOver) extra += '<div class="at-muted" style="font-size:13px;">' + app.esc(app.koDate(r.workDate)) + ' 출근 기록이 아직 근무중입니다.</div>';
    if (x.day) {
      timeHtml = segListHtml(x.day);
      badges += ' <span class="badge tag">다시 출근 ' + (x.day.count - 1) + '회</span>';
    }
    if (r.memo) extra += '<div class="memo">' + app.esc(r.memo) + '</div>';
    return '<article class="item' + (x.flagged ? ' at-flag-card' : '') + '" data-id="' + app.esc(r.id) + '">' +
      '<div class="item-head"><div class="item-title">' + title + '</div><div class="badges">' + badges + '</div></div>' +
      timeHtml + extra + '</article>';
  }

  /* ---------- 관리자: 전체 이력 ---------- */
  function loadHistory() {
    if (!st.historyMonth) st.historyMonth = app.todayKst().substring(0, 7);
    $('atView').innerHTML = '<div class="skel" aria-label="불러오는 중"><i></i><i></i><i></i></div>';
    return app.call('attendance.adminHistory', {
      month: st.historyMonth || 'ALL',
      userId: st.historyUser || 'ALL',
      flag: st.historyFlag || 'ALL'
    }).then(function (res) {
      st.history = res;
      if (st.subtab === 'history') renderHistory();
    }).catch(function (err) {
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function histMonthOptions(months) {
    var cur = st.historyMonth || 'ALL';
    var list = (months || []).slice();
    if (cur !== 'ALL' && list.indexOf(cur) < 0) list.push(cur);
    list.sort().reverse();
    var html = '<option value="ALL"' + (cur === 'ALL' ? ' selected' : '') + '>전체 월</option>';
    html += list.map(function (m) {
      var label = /^\d{4}-\d{2}$/.test(m) ? (m.substring(0, 4) + '년 ' + m.substring(5, 7) + '월') : m;
      return '<option value="' + app.esc(m) + '"' + (m === cur ? ' selected' : '') + '>' + app.esc(label) + '</option>';
    }).join('');
    return html;
  }

  function histUserOptions(employees) {
    var cur = st.historyUser || 'ALL';
    var html = '<option value="ALL"' + (cur === 'ALL' ? ' selected' : '') + '>전체 직원</option>';
    html += (employees || []).map(function (e) {
      return '<option value="' + app.esc(e.id) + '"' + (e.id === cur ? ' selected' : '') + '>' + app.esc(e.name + ' (' + e.id + ')') + '</option>';
    }).join('');
    return html;
  }

  function histFlagOptions() {
    var cur = st.historyFlag || 'ALL';
    var list = [
      { v: 'ALL', label: '전체 판정' },
      { v: '반경외', label: '반경외' },
      { v: '위치미수집', label: '위치미수집' },
      { v: '사무실미설정', label: '사무실미설정' },
      { v: '사무실', label: '사무실' }
    ];
    return list.map(function (o) {
      return '<option value="' + app.esc(o.v) + '"' + (cur === o.v ? ' selected' : '') + '>' + app.esc(o.label) + '</option>';
    }).join('');
  }

  function renderHistory() {
    var res = st.history;
    if (!res) return;
    var c = res.counts || { total: 0, outside: 0, noLocation: 0, unset: 0 };
    var html = '<div class="filters">' +
      '<div><label class="flabel" for="atHistMonth">근무월</label><select class="input" id="atHistMonth">' + histMonthOptions(res.months) + '</select></div>' +
      '<div><label class="flabel" for="atHistUser">직원</label><select class="input" id="atHistUser">' + histUserOptions(res.employees) + '</select></div>' +
      '</div>' +
      '<div class="filters" style="grid-template-columns: 1fr;">' +
      '<div><label class="flabel" for="atHistFlag">위치 판정</label><select class="input" id="atHistFlag">' + histFlagOptions() + '</select></div>' +
      '</div>' +
      '<div class="at-stats-note-row"><span>총 ' + c.total + '건 · 반경외 ' + c.outside + ' · 위치미수집 ' + c.noLocation + ' · 사무실미설정 ' + c.unset + '</span>' +
      '<button type="button" class="link-btn inline-refresh" data-action="at-refresh">새로고침</button></div>';
    if (!res.items || !res.items.length) {
      html += '<div class="empty">조건에 맞는 출퇴근 기록이 없습니다.</div>';
    } else {
      html += '<div class="list-grid">';
      res.items.forEach(function (r) { html += recordCardHtml(r, true); });
      html += '</div>';
    }
    $('atView').innerHTML = html;
  }

  /* ---------- 관리자: 월말 급여·근태 정산표 ---------- */
  function loadSettlement() {
    if (!st.settleMonth) st.settleMonth = app.todayKst().substring(0, 7);
    $('atView').innerHTML = '<div class="skel" aria-label="불러오는 중"><i></i><i></i><i></i></div>';
    return app.call('attendance.settlement', { month: st.settleMonth }).then(function (res) {
      st.settlement = res;
      st.settleMonth = res.month || st.settleMonth;
      if (st.subtab === 'settle') renderSettlement();
    }).catch(function (err) {
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function renderSettlement() {
    var d = st.settlement;
    if (!d) return;
    var month = d.month || st.settleMonth || '';
    var html = '<div class="card form-card">' +
      '<h2 class="sec-title">월말 급여·근태 정산표</h2>' +
      '<p class="hint">월을 고르면 직원별 출근일수·정상퇴근·위치외(반경외)·위치미수집 건수와 인정 연장·야간·주말 시간(승인 시간과 실제 시작·종료 중 짧은 쪽, 분 단위)을 자동으로 모읍니다. 일반 근무는 분 단위로 계산하지 않습니다.</p>' +
      '<div class="row2">' +
        '<div class="field"><label for="atSettleMonth">귀속월</label><input type="month" class="input" id="atSettleMonth" value="' + app.esc(month) + '"></div>' +
        '<div class="field" style="display:flex;align-items:flex-end;"><button type="button" class="btn primary block" id="atSettleExportBtn" data-action="at-settle-export">CSV 다운로드</button></div>' +
      '</div>' +
      '</div>';
    html += '<div class="at-table-wrap"><table class="at-table">' +
      '<thead><tr><th>직원</th><th>출근일수</th><th>정상퇴근</th><th>위치외·미수집</th><th>인정 연장·야간·주말</th></tr></thead><tbody>';
    (d.rows || []).forEach(function (r) {
      var flagCell = r.flaggedCount
        ? '<span class="badge at-warn">' + r.flaggedCount + '건</span>'
        : '<span class="at-muted">0건</span>';
      if (r.flaggedCount) {
        flagCell += '<br><span class="at-muted" style="font-size:11px;">반경외 ' + (r.outsideCount || 0) + ' · 미수집 ' + (r.noLocationCount || 0) + '</span>';
      }
      html += '<tr>' +
        '<td><b>' + app.esc(r.name) + '</b><br><span class="at-muted" style="font-size:11px;">' + app.esc(r.userId) + '</span></td>' +
        '<td>' + (r.attendanceDays || 0) + '일' +
          (r.externalCount ? '<br><span class="at-muted" style="font-size:11px;">외부근무 ' + r.externalCount + '일</span>' : '') +
          (r.againCount ? '<br><span class="at-muted" style="font-size:11px;">다시 출근 ' + r.againCount + '회</span>' : '') + '</td>' +
        '<td>' + (r.normalOutDays || 0) + '일</td>' +
        '<td>' + flagCell + '</td>' +
        '<td>' + app.esc(app.fmtDuration(r.overtimeMinutes || 0)) +
          (r.overtimeCount ? '<br><span class="at-muted" style="font-size:11px;">' + r.overtimeCount + '건</span>' : '') +
          (r.otStampMissing ? '<br><span class="badge at-warn">시작·종료 누락 ' + r.otStampMissing + '건</span>' : '') +
          (r.otStampFlagged ? '<br><span class="badge at-flag">위치 확인필요 ' + r.otStampFlagged + '회</span>' : '') + '</td>' +
        '</tr>';
    });
    var t = d.totals || {};
    html += '<tr class="at-total-row"><td>합계</td>' +
      '<td>' + (t.attendanceDays || 0) + '일</td>' +
      '<td>' + (t.normalOutDays || 0) + '일</td>' +
      '<td>' + (t.flaggedCount || 0) + '건</td>' +
      '<td>' + app.esc(app.fmtDuration(t.overtimeMinutes || 0)) + '</td></tr>';
    html += '</tbody></table></div>';
    if (t.unsetCount) {
      html += '<p class="hint" style="margin-top:8px;">참고: 사무실 위치 미설정으로 판정이 보류된 기록 ' + t.unsetCount + '건은 위치외·미수집에 넣지 않았습니다.</p>';
    }
    $('atView').innerHTML = html;
  }

  function exportSettlement(btn) {
    app.setBusy(btn, true, '만드는 중…');
    app.call('attendance.settlementExport', { month: st.settleMonth || app.todayKst().substring(0, 7) }).then(function (res) {
      app.setBusy(btn, false);
      var blob = new Blob(['\uFEFF' + res.csv], { type: 'text/csv;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = res.filename || ('모담_월말정산_' + (res.month || '') + '.csv');
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        try { document.body.removeChild(a); } catch (e) {}
        try { URL.revokeObjectURL(url); } catch (e2) {}
      }, 1500);
      app.toast('CSV 파일을 만들었습니다. 기기에 저장되면 엑셀에서 열 수 있습니다.');
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  /* ---------- 관리자: 사무실 위치 설정 ---------- */
  function loadSettings() {
    $('atView').innerHTML = '<div class="skel" aria-label="불러오는 중"><i></i><i></i><i></i></div>';
    return app.call('attendance.adminToday', {}).then(function (res) {
      st.adminToday = res;
      st.settings = res.settings;
      if (st.subtab === 'settings') renderSettings();
    }).catch(function (err) {
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function gpsOptions(required) {
    return '<option value="선택"' + (!required ? ' selected' : '') + '>선택 (기본)</option>' +
      '<option value="필수"' + (required ? ' selected' : '') + '>필수</option>';
  }

  function savedSummary(s) {
    if (!s || !s.officeConfigured) return '아직 저장되지 않음 — 사무실 좌표를 입력하여 주십시오.';
    return '위도 ' + s.officeLat + ' · 경도 ' + s.officeLng + ' · 반경 ' + s.radiusM + 'm · GPS 수집 ' +
      (s.gpsRequired ? '필수' : '선택') + ' · 정규 ' + (s.workStart || '09:00') + '~' + (s.workEnd || '18:00');
  }

  function renderSettings() {
    var s = st.settings || { officeLat: null, officeLng: null, radiusM: 150, gpsRequired: false, officeConfigured: false };
    var latVal = (s.officeLat === null || s.officeLat === undefined) ? '' : String(s.officeLat);
    var lngVal = (s.officeLng === null || s.officeLng === undefined) ? '' : String(s.officeLng);
    var radVal = s.radiusM || 150;
    var h = '<div class="card form-card">' +
      '<h2 class="sec-title">사무실 위치 설정</h2>' +
      '<p class="hint">사무실에 서서 아래 [현재 내 위치로 사무실 좌표 채우기]를 한 번 누르고 [설정 저장]을 누르면 끝입니다. 위도·경도를 직접 적어도 됩니다.</p>' +
      '<button type="button" class="btn block" id="atFillFromGpsBtn" data-action="at-fill-gps">현재 내 위치로 사무실 좌표 채우기</button>' +
      '<div class="row2" style="margin-top:14px;">' +
        '<div class="field"><label for="atOfficeLat">사무실 위도</label><input type="number" step="any" inputmode="decimal" class="input" id="atOfficeLat" value="' + app.esc(latVal) + '" placeholder="예) 36.593900"></div>' +
        '<div class="field"><label for="atOfficeLng">사무실 경도</label><input type="number" step="any" inputmode="decimal" class="input" id="atOfficeLng" value="' + app.esc(lngVal) + '" placeholder="예) 127.502700"></div>' +
      '</div>' +
      '<div class="row2">' +
        '<div class="field"><label for="atRadiusM">허용 반경(m)</label><input type="number" min="10" max="5000" step="1" inputmode="numeric" class="input" id="atRadiusM" value="' + app.esc(String(radVal)) + '"></div>' +
        '<div class="field"><label for="atGpsRequired">GPS 수집</label><select class="input" id="atGpsRequired">' + gpsOptions(s.gpsRequired) + '</select></div>' +
      '</div>' +
      '<p class="hint-inline">GPS 수집 「선택」: 위치 권한이 거부돼도 사유를 적고 「위치미수집」으로 기록할 수 있습니다(기본값). 「필수」: GPS 없이는 출퇴근 기록 불가.</p>' +
      '<div class="row2">' +
        '<div class="field"><label for="atWorkStart">정규 출근시각</label><input type="time" class="input" id="atWorkStart" value="' + app.esc(s.workStart || '09:00') + '"></div>' +
        '<div class="field"><label for="atWorkEnd">정규 퇴근시각</label><input type="time" class="input" id="atWorkEnd" value="' + app.esc(s.workEnd || '18:00') + '"></div>' +
      '</div>' +
      '<p class="hint-inline">퇴근 후 「다시 출근」한 구간 중 이 시간대 밖(주말은 전부)은 연장근무 사후 신청으로 자동 등록되어 승인 대기에 올라갑니다.</p>' +
      '<button type="button" class="btn primary block" id="atSaveSettingsBtn" data-action="at-save-settings">설정 저장</button>' +
      '<p class="hint-inline" style="margin-top:10px;">현재 저장값: ' + app.esc(savedSummary(s)) + '</p>' +
      '</div>';
    $('atView').innerHTML = h;
  }

  function fillFromGps(btn) {
    app.setBusy(btn, true, '위치 확인 중…');
    getPosition().then(function (pos) {
      app.setBusy(btn, false);
      $('atOfficeLat').value = String(Math.round(pos.lat * 1e7) / 1e7);
      $('atOfficeLng').value = String(Math.round(pos.lng * 1e7) / 1e7);
      var acc = (pos.accuracy === '' || pos.accuracy === null) ? '' : (' (정확도 ±' + Math.round(pos.accuracy) + ' m)');
      app.toast('현재 위치를 입력칸에 채웠습니다.' + acc + ' [설정 저장]을 눌러 주십시오.');
    }).catch(function (err) {
      app.setBusy(btn, false);
      app.toast((err && err.message) ? err.message : '위치를 가져오지 못했습니다.', true);
    });
  }

  function saveSettings(btn) {
    var latS = $('atOfficeLat').value;
    var lngS = $('atOfficeLng').value;
    var lat = Number(latS);
    var lng = Number(lngS);
    var radiusM = Number($('atRadiusM').value || 150);
    var gpsRequired = $('atGpsRequired').value === '필수';
    if (latS === '' || lngS === '' || isNaN(lat) || isNaN(lng)) {
      app.toast('사무실 위도와 경도를 모두 입력하여 주십시오.', true);
      return;
    }
    if (isNaN(radiusM) || radiusM < 10 || radiusM > 5000) {
      app.toast('허용 반경은 10~5000m 사이로 입력하여 주십시오.', true);
      return;
    }
    app.setBusy(btn, true, '저장 중…');
    app.call('attendance.saveSettings', {
      officeLat: lat, officeLng: lng, radiusM: radiusM, gpsRequired: gpsRequired,
      workStart: $('atWorkStart') ? $('atWorkStart').value : '', workEnd: $('atWorkEnd') ? $('atWorkEnd').value : ''
    }).then(function (res) {
      st.settings = res.settings;
      if (st.adminToday) st.adminToday.settings = res.settings;
      app.toast(res.message || '사무실 위치 설정을 저장했습니다.');
      renderSettings();
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  /* ---------- 이벤트 ---------- */
  function findAction(node) {
    var el = node;
    while (el && el !== root) {
      if (el.getAttribute && el.getAttribute('data-action')) return el;
      el = el.parentNode;
    }
    return null;
  }

  root.addEventListener('click', function (ev) {
    var el = findAction(ev.target);
    if (!el) return;
    var action = el.getAttribute('data-action');

    if (action === 'at-subtab') {
      st.subtab = el.getAttribute('data-subtab');
      st.fallback = null;
      renderSubtabs();
      openSubtab();
    } else if (action === 'at-clock-in') {
      startClock('in');
    } else if (action === 'at-clock-out') {
      startClock('out');
    } else if (action === 'at-fallback-submit') {
      submitFallback(el.getAttribute('data-mode'), el);
    } else if (action === 'at-external') {
      st.external = el.getAttribute('data-mode'); st.fallback = null; renderMe();
    } else if (action === 'at-external-cancel') {
      st.external = null; renderMe();
    } else if (action === 'at-external-submit') {
      submitExternal(el.getAttribute('data-mode'), el);
    } else if (action === 'at-again') {
      st.againForm = true; st.again = null; st.fallback = null; st.external = null; renderMe();
      setTimeout(function () { if ($('atAgainReason')) $('atAgainReason').focus(); }, 30);
    } else if (action === 'at-again-next') {
      var ar = ($('atAgainReason') && $('atAgainReason').value ? $('atAgainReason').value : '').trim();
      if (!ar) { app.toast('다시 출근 사유를 입력하여 주십시오.', true); if ($('atAgainReason')) $('atAgainReason').focus(); return; }
      st.again = { reason: ar }; st.againForm = false; renderMe();
    } else if (action === 'at-again-cancel') {
      st.again = null; st.againForm = false; st.fallback = null; st.external = null; renderMe();
    } else if (action === 'at-open-consent') {
      if (app.openConsent) app.openConsent();
    } else if (action === 'at-fallback-cancel') {
      st.fallback = null;
      renderMe();
    } else if (action === 'at-refresh') {
      if (st.subtab === 'today') loadAdminToday();
      else if (st.subtab === 'history') loadHistory();
      else if (st.subtab === 'settle') loadSettlement();
    } else if (action === 'at-fill-gps') {
      fillFromGps(el);
    } else if (action === 'at-save-settings') {
      saveSettings(el);
    } else if (action === 'at-settle-export') {
      exportSettlement(el);
    }
  });

  root.addEventListener('change', function (ev) {
    var t = ev.target;
    if (!t) return;
    if (t.id === 'atMyMonth') {
      st.myMonth = t.value;
      loadMe();
    } else if (t.id === 'atHistMonth') {
      st.historyMonth = t.value;
      loadHistory();
    } else if (t.id === 'atHistUser') {
      st.historyUser = t.value;
      loadHistory();
    } else if (t.id === 'atHistFlag') {
      st.historyFlag = t.value;
      loadHistory();
    } else if (t.id === 'atSettleMonth') {
      st.settleMonth = t.value;
      loadSettlement();
    }
  });

  app.registerView('attendance', { onShow: onShow });
})();

;

(function () {
  'use strict';
  var app = window.ModamApp;
  function $(id) { return document.getElementById(id); }
  var esc = function (s) { return app.esc(s); };
  var DOW = ['일', '월', '화', '수', '목', '금', '토'];
  var KINDS = ['촬영', '편집·납품', '회의·미팅', '출장', '휴무', '기타'];

  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function ymOf(dateStr) { return dateStr.substring(0, 7); }
  function shiftYm(ym, d) {
    var y = Number(ym.substring(0, 4)), m = Number(ym.substring(5, 7)) - 1 + d;
    y += Math.floor(m / 12); m = ((m % 12) + 12) % 12;
    return y + '-' + pad(m + 1);
  }
  function ymLabel(ym) { return ym.substring(0, 4) + '년 ' + Number(ym.substring(5, 7)) + '월'; }
  function dateLabel(ds) {
    var p = ds.split('-');
    var dt = new Date(Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2])));
    return Number(p[1]) + '월 ' + Number(p[2]) + '일 (' + DOW[dt.getUTCDay()] + ')';
  }
  function onDay(items, ds) { return (items || []).filter(function (x) { return x.startDate <= ds && x.endDate >= ds; }); }
  function kindCls(k) { return 'k-' + (KINDS.indexOf(k) >= 0 ? k : '기타'); }
  function whenText(x) {
    if (x.startTime) return x.startTime + (x.endTime ? '~' + x.endTime : '');
    return '종일';
  }
  function rangeText(x) {
    if (x.startDate === x.endDate) return '';
    return dateLabel(x.startDate) + ' ~ ' + dateLabel(x.endDate);
  }

  /** 월 달력 HTML. opts: { selected, compact, actionPrefix } */
  function monthGrid(ym, items, opts) {
    opts = opts || {};
    var pre = opts.actionPrefix || 'sc';
    var y = Number(ym.substring(0, 4)), m = Number(ym.substring(5, 7));
    var first = new Date(Date.UTC(y, m - 1, 1));
    var startDow = first.getUTCDay();
    var days = new Date(Date.UTC(y, m, 0)).getUTCDate();
    var cells = Math.ceil((startDow + days) / 7) * 7;
    var today = app.todayKst();
    var html = '<div class="cal-grid' + (opts.compact ? ' compact' : '') + '" role="grid">';
    DOW.forEach(function (d, i) { html += '<div class="cal-dow' + (i === 0 ? ' sun' : (i === 6 ? ' sat' : '')) + '">' + d + '</div>'; });
    for (var c = 0; c < cells; c++) {
      var dt = new Date(Date.UTC(y, m - 1, 1 - startDow + c));
      var ds = dt.getUTCFullYear() + '-' + pad(dt.getUTCMonth() + 1) + '-' + pad(dt.getUTCDate());
      var dow = dt.getUTCDay();
      var list = onDay(items, ds);
      var cls = 'cal-cell' + (ymOf(ds) !== ym ? ' out' : '') + (ds === today ? ' today' : '') +
        (ds === opts.selected ? ' sel' : '') + (dow === 0 ? ' sun' : (dow === 6 ? ' sat' : ''));
      html += '<button type="button" class="' + cls + '" data-action="' + pre + '-day" data-date="' + ds + '" aria-label="' + esc(dateLabel(ds) + (list.length ? ', 일정 ' + list.length + '건' : '')) + '">';
      html += '<span class="cal-num">' + dt.getUTCDate() + '</span>';
      if (list.length) {
        html += '<span class="cal-dots">' + list.slice(0, 4).map(function (x) { return '<i class="cal-dot ' + kindCls(x.kind) + '"></i>'; }).join('') + '</span>';
        var maxBars = opts.compact ? 2 : 3;
        list.slice(0, maxBars).forEach(function (x) { html += '<span class="cal-bar ' + kindCls(x.kind) + '">' + esc(x.title) + '</span>'; });
        if (list.length > maxBars) html += '<span class="cal-more">+' + (list.length - maxBars) + '</span>';
      }
      html += '</button>';
    }
    return html + '</div>';
  }

  function legend() {
    return '<div class="cal-legend">' + KINDS.map(function (k) { return '<span><i class="' + kindCls(k) + '"></i>' + esc(k) + '</span>'; }).join('') + '</div>';
  }

  function eventRow(x, withActions) {
    var sub = [x.kind, x.place, x.people].filter(function (v) { return !!v; }).join(' · ');
    var rt = rangeText(x);
    var html = '<div class="ev-row"><span class="ev-bar ' + kindCls(x.kind) + '"></span><div class="ev-main">' +
      '<div class="ev-title">' + esc(x.title) + '</div>' +
      '<div class="ev-sub">' + esc(sub) + (rt ? '<br>' + esc(rt) : '') + '</div>' +
      (x.memo ? '<div class="ev-sub">' + esc(x.memo) + '</div>' : '');
    if (withActions) {
      html += '<div class="ev-actions"><button type="button" class="btn small" data-action="sc-edit" data-id="' + esc(x.id) + '">수정</button>' +
        '<button type="button" class="btn small danger-outline" data-action="sc-del" data-id="' + esc(x.id) + '">삭제</button></div>';
    }
    html += '</div><div class="ev-when">' + esc(whenText(x)) + '</div></div>';
    return html;
  }

  window.ModamCal = {
    monthGrid: monthGrid, legend: legend, eventRow: eventRow, onDay: onDay,
    shiftYm: shiftYm, ymLabel: ymLabel, dateLabel: dateLabel, whenText: whenText, kindCls: kindCls, KINDS: KINDS
  };

  /* ---------- 스케줄표 화면 ---------- */
  var st = { ym: '', selected: '', data: null, form: null, pendingDelete: '', busy: false };

  function isManager() { return !!(st.data && st.data.canManage); }

  function onShow() {
    if (!st.ym) st.ym = ymOf(app.todayKst());
    if (!st.selected || ymOf(st.selected) !== st.ym) st.selected = (st.ym === ymOf(app.todayKst())) ? app.todayKst() : st.ym + '-01';
    st.form = null; st.pendingDelete = '';
    $('scForm').innerHTML = '';
    load();
  }

  function load() {
    renderHead();
    if (!st.data || st.data.ym !== st.ym) $('scCal').innerHTML = app.skeleton(3);
    var ym = st.ym;
    return app.call('schedule.month', { ym: ym }).then(function (res) {
      if (ym !== st.ym) return;
      st.data = res;
      render();
    }).catch(function (err) {
      if (err.code !== 'AUTH') { app.toast(err.message, true); $('scCal').innerHTML = '<div class="empty">스케줄을 불러오지 못했습니다.</div>'; }
    });
  }

  function renderHead() {
    var html = '<div class="cal-head">' +
      '<button type="button" class="cal-nav" data-action="sc-prev" aria-label="이전 달">‹</button>' +
      '<span class="cal-title">' + esc(ymLabel(st.ym)) + '</span>' +
      '<button type="button" class="cal-nav" data-action="sc-next" aria-label="다음 달">›</button>' +
      '<button type="button" class="cal-today-btn" data-action="sc-today">오늘</button><span class="spacer"></span>';
    if (isManager()) html += '<button type="button" class="btn small primary" data-action="sc-new">+ 일정 추가</button>';
    html += '</div>';
    if (st.data && st.data.readOnly) {
      html += '<p class="sc-sync">일정은 ' + esc(st.data.syncSource || '타임트리') + '에서 관리합니다 · ' +
        (st.data.lastSync ? '마지막 반영 ' + esc(st.data.lastSync) : '아직 반영 전') + '</p>';
    }
    $('scHead').innerHTML = html;
  }

  function render() {
    renderHead();
    var items = (st.data && st.data.items) || [];
    $('scCal').innerHTML = monthGrid(st.ym, items, { selected: st.selected });
    $('scLegend').innerHTML = legend();
    renderDay();
    var list = items;
    var html = '<div class="sc-day-title"><span>' + esc(ymLabel(st.ym)) + ' 일정</span><span class="tab-count">' + list.length + '</span></div>';
    if (!list.length) html += '<div class="sc-empty">등록된 일정이 없습니다.' + (isManager() ? ' [+ 일정 추가]로 등록하여 주십시오.' : '') + '</div>';
    else html += list.map(function (x) {
      return eventRow({ id: x.id, title: x.title, kind: x.kind, place: x.place, people: '', memo: '', startDate: x.startDate, endDate: x.endDate, startTime: x.startTime, endTime: x.endTime }, false)
        .replace('<div class="ev-when">', '<div class="ev-when">' + esc(dateLabel(x.startDate).replace(/ \(.\)$/, '')) + '<small>');
    }).join('').replace(/<small>([^<]*)<\/div>/g, '<small>$1</small></div>');
    $('scMonthList').innerHTML = html;
  }

  function renderDay() {
    var items = onDay((st.data && st.data.items) || [], st.selected);
    var html = '<div class="sc-day-title"><span>' + esc(dateLabel(st.selected)) + '</span>' +
      (isManager() ? '<button type="button" class="link-btn inline-refresh" data-action="sc-new" data-date="' + esc(st.selected) + '">+ 이 날 추가</button>' : '') + '</div>';
    if (!items.length) html += '<div class="sc-empty">이 날은 일정이 없습니다.</div>';
    else html += items.map(function (x) {
      var row = eventRow(x, isManager());
      if (st.pendingDelete === x.id) {
        row += '<div class="panel nc-confirm"><p class="panel-note">이 일정을 삭제할까요? 시트에는 기록이 남습니다.</p><div class="panel-actions">' +
          '<button type="button" class="btn danger" data-action="sc-del-yes" data-id="' + esc(x.id) + '">삭제</button>' +
          '<button type="button" class="btn" data-action="sc-del-no">취소</button></div></div>';
      }
      return row;
    }).join('');
    $('scDay').innerHTML = html;
  }

  /* ---------- 관리자: 추가·수정 ---------- */
  function openForm(x, date) {
    var d = date || st.selected || app.todayKst();
    st.form = x ? JSON.parse(JSON.stringify(x)) : { id: '', title: '', kind: '촬영', startDate: d, endDate: d, startTime: '', endTime: '', place: '', people: '', memo: '' };
    renderForm();
    try { $('scForm').scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) {}
  }

  function renderForm() {
    var f = st.form;
    if (!f) { $('scForm').innerHTML = ''; return; }
    var allDay = !f.startTime;
    var html = '<div class="card form-card"><h3 class="sec-title">' + (f.id ? '일정 수정' : '일정 추가') + '</h3>' +
      '<div class="field"><label for="scTitle">제목</label><input id="scTitle" class="input" maxlength="80" value="' + esc(f.title) + '" placeholder="예) ○○시청 행사 촬영"></div>' +
      '<div class="field"><label>구분</label><div class="sc-kinds">' + KINDS.map(function (k) {
        return '<button type="button" class="chip' + (f.kind === k ? ' active' : '') + '" data-action="sc-kind" data-kind="' + esc(k) + '">' + esc(k) + '</button>';
      }).join('') + '</div></div>' +
      '<div class="row2"><div class="field"><label for="scStart">시작일</label><input id="scStart" type="date" class="input" value="' + esc(f.startDate) + '"></div>' +
      '<div class="field"><label for="scEnd">종료일</label><input id="scEnd" type="date" class="input" value="' + esc(f.endDate) + '"></div></div>' +
      '<label class="sc-allday"><input type="checkbox" id="scAllDay"' + (allDay ? ' checked' : '') + '> 종일</label>' +
      '<div class="row2' + (allDay ? ' hidden' : '') + '" id="scTimes"><div class="field"><label for="scST">시작 시각</label><input id="scST" type="time" class="input" value="' + esc(f.startTime) + '"></div>' +
      '<div class="field"><label for="scET">종료 시각</label><input id="scET" type="time" class="input" value="' + esc(f.endTime) + '"></div></div>' +
      '<div class="row2"><div class="field"><label for="scPlace">장소</label><input id="scPlace" class="input" maxlength="200" value="' + esc(f.place) + '"></div>' +
      '<div class="field"><label for="scPeople">담당</label><input id="scPeople" class="input" maxlength="200" value="' + esc(f.people) + '" placeholder="예) 우영, 준민"></div></div>' +
      '<div class="field"><label for="scMemo">메모</label><textarea id="scMemo" class="input" maxlength="1000">' + esc(f.memo) + '</textarea></div>' +
      '<div class="form-error" id="scErr" role="alert"></div>' +
      '<div class="panel-actions"><button type="button" class="btn primary" id="scSaveBtn" data-action="sc-save">저장</button>' +
      '<button type="button" class="btn" data-action="sc-cancel">취소</button></div></div>';
    $('scForm').innerHTML = html;
  }

  function readForm() {
    var f = st.form;
    f.title = $('scTitle').value.trim();
    f.startDate = $('scStart').value;
    f.endDate = $('scEnd').value || f.startDate;
    var allDay = $('scAllDay').checked;
    f.startTime = allDay ? '' : $('scST').value;
    f.endTime = allDay ? '' : $('scET').value;
    f.place = $('scPlace').value.trim();
    f.people = $('scPeople').value.trim();
    f.memo = $('scMemo').value.trim();
    return f;
  }

  function save(btn) {
    if (st.busy) return;
    var f = readForm();
    if (!f.title) { $('scErr').textContent = '제목을 입력하여 주십시오.'; return; }
    if (!f.startDate) { $('scErr').textContent = '시작일을 입력하여 주십시오.'; return; }
    if (f.endDate < f.startDate) { $('scErr').textContent = '종료일은 시작일과 같거나 뒤여야 합니다.'; return; }
    st.busy = true;
    app.setBusy(btn, true, '저장 중…');
    var payload = { id: f.id, title: f.title, kind: f.kind, startDate: f.startDate, endDate: f.endDate, startTime: f.startTime, endTime: f.endTime, place: f.place, people: f.people, memo: f.memo, ym: ymOf(f.startDate) };
    app.call('schedule.save', payload).then(function (res) {
      st.busy = false;
      st.form = null; $('scForm').innerHTML = '';
      st.ym = res.ym; st.selected = f.startDate; st.data = res;
      app.seedCache('schedule.month', { ym: res.ym }, res);
      render();
      app.toast(f.id ? '일정을 수정했습니다.' : '일정을 추가했습니다.');
    }).catch(function (err) {
      st.busy = false;
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') $('scErr').textContent = err.message;
    });
  }

  function doDelete(id, btn) {
    if (st.busy) return;
    st.busy = true;
    app.setBusy(btn, true, '삭제 중…');
    app.call('schedule.delete', { id: id, ym: st.ym }).then(function (res) {
      st.busy = false; st.pendingDelete = ''; st.data = res;
      app.seedCache('schedule.month', { ym: res.ym }, res);
      render();
      app.toast('일정을 삭제했습니다.');
    }).catch(function (err) {
      st.busy = false; app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function findItem(id) {
    var items = (st.data && st.data.items) || [];
    for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i];
    return null;
  }

  var root = $('screen-schedule');
  root.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-action]') : null;
    if (!el || !root.contains(el)) return;
    var a = el.getAttribute('data-action');
    if (a === 'sc-prev' || a === 'sc-next') {
      st.ym = shiftYm(st.ym, a === 'sc-prev' ? -1 : 1);
      st.selected = st.ym + '-01'; st.pendingDelete = '';
      load();
    } else if (a === 'sc-today') {
      st.ym = ymOf(app.todayKst()); st.selected = app.todayKst(); load();
    } else if (a === 'sc-day') {
      var ds = el.getAttribute('data-date');
      st.pendingDelete = '';
      if (ymOf(ds) !== st.ym) { st.ym = ymOf(ds); st.selected = ds; load(); return; }
      st.selected = ds;
      var cells = root.querySelectorAll('.cal-cell');
      for (var i = 0; i < cells.length; i++) cells[i].classList.toggle('sel', cells[i].getAttribute('data-date') === ds);
      renderDay();
      if (window.innerWidth < 1100) { try { $('scDay').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {} }
    } else if (a === 'sc-new') {
      openForm(null, el.getAttribute('data-date'));
    } else if (a === 'sc-edit') {
      var x = findItem(el.getAttribute('data-id'));
      if (x) openForm(x);
    } else if (a === 'sc-cancel') {
      st.form = null; renderForm();
    } else if (a === 'sc-kind') {
      readForm(); st.form.kind = el.getAttribute('data-kind'); renderForm();
    } else if (a === 'sc-save') {
      save(el);
    } else if (a === 'sc-del') {
      st.pendingDelete = el.getAttribute('data-id'); renderDay();
    } else if (a === 'sc-del-no') {
      st.pendingDelete = ''; renderDay();
    } else if (a === 'sc-del-yes') {
      doDelete(el.getAttribute('data-id'), el);
    }
  });
  root.addEventListener('change', function (ev) {
    if (ev.target && ev.target.id === 'scAllDay') {
      $('scTimes').classList.toggle('hidden', ev.target.checked);
    } else if (ev.target && ev.target.id === 'scStart') {
      var e = $('scEnd');
      if (e && (!e.value || e.value < ev.target.value)) e.value = ev.target.value;
    }
  });

  app.registerView('schedule', { onShow: onShow, title: '스케줄표' });
})();

;

(function () {
  'use strict';
  var app = window.ModamApp;
  function $(id) { return document.getElementById(id); }
  var root = $('screen-leave');
  var st = { tab: '', my: null, admin: null, kind: '종일', editing: '', lastUser: '' };
  function isAdmin() { var u = app.getUser(); return !!u && u.role === '관리자'; }
  function d(n) { n = Number(n) || 0; return (Math.round(n * 2) / 2).toString(); }
  function esc(s) { return app.esc(s); }
  function badge(s) {
    var cls = s === '승인' ? 'ok' : s === '반려' ? 'reject' : s === '대기' ? 'pending' : 'tag';
    return '<span class="badge ' + cls + '">' + esc(s) + '</span>';
  }
  function range(a) { return a.start + (a.end && a.end !== a.start ? ' ~ ' + a.end : '') + ' · ' + a.kind; }

  function onShow() {
    var u = app.getUser(); if (!u) return;
    if (st.lastUser !== u.id) { st.lastUser = u.id; st.tab = ''; st.my = null; st.admin = null; }
    if (isAdmin()) {
      if (!st.tab) st.tab = 'admin';
      $('lvSubtabs').classList.remove('hidden');
      renderTabs();
    } else { st.tab = 'my'; $('lvSubtabs').classList.add('hidden'); }
    open();
  }
  function renderTabs() {
    var pend = st.admin ? (st.admin.pending || []).length : 0;
    $('lvSubtabs').innerHTML = [['admin', '승인·직원 현황'], ['my', '내 연차']].map(function (t) {
      return '<button type="button" class="subtab-btn' + (st.tab === t[0] ? ' active' : '') + '" data-action="lv-tab" data-tab="' + t[0] + '">' + t[1] +
        (t[0] === 'admin' && pend ? '<span class="tab-count">' + pend + '</span>' : '') + '</button>';
    }).join('');
  }
  function open() {
    if (st.tab === 'admin') {
      if (!st.admin) $('lvView').innerHTML = app.skeleton(4); else renderAdmin();
      app.call('leave.admin', {}).then(function (r) { st.admin = r; renderTabs(); if (st.tab === 'admin') renderAdmin(); })
        .catch(function (e) { if (e.code !== 'AUTH') $('lvView').innerHTML = '<div class="empty">' + esc(e.message) + '</div>'; });
    } else {
      if (!st.my) $('lvView').innerHTML = app.skeleton(4); else renderMy();
      app.call('leave.my', {}).then(function (r) { st.my = r; if (st.tab === 'my') renderMy(); })
        .catch(function (e) { if (e.code !== 'AUTH') $('lvView').innerHTML = '<div class="empty">' + esc(e.message) + '</div>'; });
    }
  }

  function statsHtml(b) {
    return '<div class="lv-stats">' +
      '<div class="lv-stat main"><span>남은 연차</span><b>' + d(b.remain) + '일</b></div>' +
      '<div class="lv-stat"><span>올해 부여</span><b>' + d(b.granted) + '일</b></div>' +
      '<div class="lv-stat"><span>사용</span><b>' + d(b.used) + '일</b></div>' +
      '<div class="lv-stat"><span>승인 대기</span><b>' + d(b.pending) + '일</b></div></div>' +
      '<p class="lv-note">' + (b.carry ? '지난해 이월 ' + d(b.carry) + '일 중 ' + d(b.carryLeft) + '일 남음(' + esc(b.carryUntil) + '까지 사용' + (b.carryExpired ? ', 기한 지남' : '') + ') · ' : '') +
      '회사 규칙: 연 ' + d(b.granted) + '일, 쓰지 못한 연차는 다음 해 2월 말까지 이월, 미사용 수당 없음. 주말·공휴일(대체·임시공휴일 포함)·회사 휴무일은 자동으로 빼고 셉니다.</p>';
  }

  function renderMy() {
    var r = st.my; if (!r) return;
    var h = statsHtml(r.balance);
    var today = app.todayKst();
    h += '<div class="card form-card"><h2 class="sec-title">연차 신청</h2>' +
      '<div class="lv-kinds">' + ['종일', '오전 반차', '오후 반차'].map(function (k) {
        return '<button type="button" class="btn' + (st.kind === k ? ' on' : '') + '" data-action="lv-kind" data-kind="' + k + '">' + k + '</button>';
      }).join('') + '</div>' +
      '<div class="row2"><div class="field"><label for="lvStart">' + (st.kind === '종일' ? '시작일' : '날짜') + '</label><input type="date" class="input" id="lvStart" value="' + today + '"></div>' +
      (st.kind === '종일' ? '<div class="field"><label for="lvEnd">종료일</label><input type="date" class="input" id="lvEnd" value="' + today + '"></div>' : '') + '</div>' +
      '<p class="lv-days" id="lvDays"></p>' +
      '<div class="field"><label for="lvReason">사유 (선택)</label><input type="text" class="input" id="lvReason" maxlength="120" placeholder="예) 개인 일정" autocomplete="off"></div>' +
      '<button type="button" class="btn primary block" data-action="lv-submit">연차 신청</button></div>';
    h += '<h3 class="sec-title" style="margin:18px 0 10px;">내 신청</h3>';
    var items = r.items || [];
    if (!items.length) h += '<div class="empty">신청한 연차가 없습니다.</div>';
    else h += '<div class="list-grid">' + items.map(function (a) {
      return '<article class="item"><div class="item-head"><div class="item-title">' + esc(range(a)) + '</div><div class="badges">' + badge(a.status) + '</div></div>' +
        '<div class="item-times">' + d(a.days) + '일' + (a.reason ? ' · ' + esc(a.reason) : '') + '</div>' +
        '<div class="at-muted" style="font-size:12px;margin-top:4px;">신청 ' + esc(a.appliedAt) + (a.decidedAt ? ' · 처리 ' + esc(a.decidedAt) + (a.decider ? ' ' + esc(a.decider) : '') : '') + '</div>' +
        (a.memo ? '<div class="memo">' + esc(a.memo) + '</div>' : '') +
        (a.status === '대기' ? '<div class="panel-actions" style="margin-top:8px;"><button type="button" class="btn small" data-action="lv-cancel" data-id="' + esc(a.id) + '">신청 취소</button></div>' : '') +
        '</article>';
    }).join('') + '</div>';
    $('lvView').innerHTML = h;
    updateDays();
  }
  function offMap() {
    var m = {};
    ((st.my && st.my.offDays) || []).forEach(function (x) { m[x.date] = x.name; });
    return m;
  }
  function count(a, b) {
    var p = a.split('-'), q = b.split('-'), off = offMap();
    var t = Date.UTC(+p[0], +p[1] - 1, +p[2]), e = Date.UTC(+q[0], +q[1] - 1, +q[2]), n = 0, skip = [];
    for (; t <= e; t += 86400000) {
      var dt = new Date(t), w = dt.getUTCDay();
      if (w === 0 || w === 6) continue;
      n++;
      var k = dt.getUTCFullYear() + '-' + ('0' + (dt.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + dt.getUTCDate()).slice(-2);
      if (off[k]) skip.push(off[k]);
    }
    return { weekdays: n, skipped: skip, work: n - skip.length };
  }
  function updateDays() {
    var el = $('lvDays'); if (!el) return;
    var s = $('lvStart') ? $('lvStart').value : '';
    var e = st.kind === '종일' ? ($('lvEnd') ? $('lvEnd').value : s) : s;
    if (!s || !e || e < s) { el.textContent = ''; return; }
    var c = count(s, e);
    var n = st.kind === '종일' ? c.work : (c.work ? 0.5 : 0);
    if (!c.weekdays) { el.textContent = '선택한 기간이 모두 주말입니다.'; return; }
    if (!n) { el.textContent = '쉬는 날(' + c.skipped.join(', ') + ')이라 연차를 쓰지 않아도 됩니다.'; return; }
    if (c.skipped.length && st.kind === '종일') {
      var names = c.skipped.filter(function (x, i) { return c.skipped.indexOf(x) === i; });
      el.innerHTML = '평일 ' + c.weekdays + '일 중 공휴일·휴무일 ' + c.skipped.length + '일 제외(' + esc(names.join(', ')) + ') → <b>실제 차감 ' + d(n) + '일</b>';
    } else {
      el.innerHTML = '실제 차감 <b>' + d(n) + '일</b> (주말·공휴일 제외)';
    }
  }
  function submit(btn) {
    var s = $('lvStart').value, e = st.kind === '종일' ? $('lvEnd').value : s;
    if (!s) { app.toast('날짜를 선택하여 주십시오.', true); return; }
    app.setBusy(btn, true, '신청 중…');
    app.call('leave.request', { kind: st.kind, start: s, end: e, reason: $('lvReason').value.trim() }).then(function (r) {
      app.toast(r.message || '신청했습니다.'); open(); app.refreshHomeIfStale(0);
    }).catch(function (err) { app.setBusy(btn, false); if (err.code !== 'AUTH') app.toast(err.message, true); });
  }

  function renderAdmin() {
    var r = st.admin; if (!r) return;
    var h = '<h3 class="sec-title" style="margin:6px 0 10px;">승인 대기</h3>';
    var pend = r.pending || [];
    if (!pend.length) h += '<div class="empty">승인을 기다리는 연차 신청이 없습니다.</div>';
    else h += '<div class="list-grid">' + pend.map(function (a) {
      return '<article class="item"><div class="item-head"><div class="item-title">' + esc(a.name) + ' · ' + esc(range(a)) + '</div><div class="badges">' + badge(a.status) + '</div></div>' +
        '<div class="item-times">' + d(a.days) + '일' + (a.reason ? ' · ' + esc(a.reason) : '') + '</div>' +
        '<div class="at-muted" style="font-size:12px;margin-top:4px;">신청 ' + esc(a.appliedAt) + '</div>' +
        '<div class="field" style="margin-top:8px;"><input type="text" class="input" id="lvMemo-' + esc(a.id) + '" maxlength="120" placeholder="메모 (반려 시 사유 필수)"></div>' +
        '<div class="panel-actions"><button type="button" class="btn primary small" data-action="lv-approve" data-id="' + esc(a.id) + '">승인</button>' +
        '<button type="button" class="btn small" data-action="lv-reject" data-id="' + esc(a.id) + '">반려</button></div></article>';
    }).join('') + '</div>';

    h += '<h3 class="sec-title" style="margin:20px 0 10px;">' + r.year + '년 직원별 현황</h3>';
    h += '<div class="lv-wrap"><table class="lv-table"><thead><tr><th>직원</th><th class="num">부여</th><th class="num">이월(남음)</th><th class="num">사용</th><th class="num">대기</th><th class="num">잔여</th><th></th></tr></thead><tbody>';
    (r.people || []).forEach(function (p) {
      var b = p.balance;
      h += '<tr><td><b>' + esc(p.name) + '</b></td><td class="num">' + d(b.granted) + '</td><td class="num">' + d(b.carry) + ' (' + d(b.carryLeft) + ')</td>' +
        '<td class="num">' + d(b.used) + '</td><td class="num">' + d(b.pending) + '</td><td class="num"><b>' + d(b.remain) + '</b></td>' +
        '<td><button type="button" class="link-btn" data-action="lv-edit" data-uid="' + esc(p.id) + '">수정</button></td></tr>';
      if (st.editing === p.id) {
        h += '<tr><td colspan="7"><div class="lv-edit">' +
          '<div class="field"><label>' + r.year + '년 부여 일수</label><input type="number" step="0.5" min="0" max="60" class="input" id="lvGrantDays" value="' + d(b.granted) + '"></div>' +
          '<div class="field"><label>지난해 이월 일수 (비우면 자동 계산)</label><input type="number" step="0.5" min="0" max="60" class="input" id="lvGrantCarry" value="' + (p.carrySet ? d(b.carry) : '') + '"></div></div>' +
          '<div class="field"><label>메모</label><input type="text" class="input" id="lvGrantMemo" maxlength="100" value="' + esc(p.grantMemo || '') + '"></div>' +
          '<div class="panel-actions"><button type="button" class="btn primary small" data-action="lv-save-grant" data-uid="' + esc(p.id) + '">저장</button>' +
          '<button type="button" class="btn small" data-action="lv-edit" data-uid="">닫기</button></div></td></tr>';
      }
    });
    h += '</tbody></table></div>';
    h += '<p class="lv-note">회사 규칙 기준입니다(기본 연 ' + d(r.defaultDays) + '일, 다음 해 2월 말까지 이월, 미사용 수당 없음). 근속에 따른 법정 일수는 넣지 않았습니다.</p>';
    h += holidayHtml(r);

    var rec = r.recent || [];
    if (rec.length) {
      h += '<h3 class="sec-title" style="margin:20px 0 10px;">최근 처리</h3><div class="list-grid">' + rec.slice(0, 20).map(function (a) {
        return '<article class="item"><div class="item-head"><div class="item-title">' + esc(a.name) + ' · ' + esc(range(a)) + '</div><div class="badges">' + badge(a.status) + '</div></div>' +
          '<div class="item-times">' + d(a.days) + '일' + (a.memo ? ' · ' + esc(a.memo) : '') + '</div></article>';
      }).join('') + '</div>';
    }
    $('lvView').innerHTML = h;
  }
  function holidayHtml(r) {
    var today = app.todayKst();
    var h = '<h3 class="sec-title" style="margin:20px 0 10px;">' + r.year + '년 휴무일 설정</h3>';
    h += '<div class="card form-card"><p class="lv-note" style="margin:0 0 10px;">공휴일·대체공휴일·임시공휴일은 자동으로 빠집니다. 창립기념일 같은 회사 휴무일을 추가하거나, 공휴일에 정상 근무하는 날은 근무일로 지정할 수 있습니다(그날 연차는 차감).</p>' +
      '<div class="row2"><div class="field"><label for="lvHolDate">날짜</label><input type="date" class="input" id="lvHolDate" value="' + today + '"></div>' +
      '<div class="field"><label for="lvHolKind">구분</label><select class="input" id="lvHolKind"><option value="회사 휴무일">회사 휴무일 추가</option><option value="근무일 지정">근무일로 지정</option></select></div></div>' +
      '<div class="field"><label for="lvHolName">이름</label><input type="text" class="input" id="lvHolName" maxlength="40" placeholder="예) 창립기념일" autocomplete="off"></div>' +
      '<button type="button" class="btn primary small" data-action="lv-hol-save">등록</button></div>';
    var cu = r.custom || [];
    if (cu.length) {
      h += '<div class="lv-wrap" style="margin-top:10px;"><table class="lv-table"><thead><tr><th>날짜</th><th>이름</th><th>구분</th><th></th></tr></thead><tbody>' +
        cu.map(function (x) {
          return '<tr><td class="num" style="text-align:left;">' + esc(x.date) + '</td><td>' + esc(x.name) + '</td><td>' + esc(x.kind) + '</td>' +
            '<td><button type="button" class="link-btn" data-action="lv-hol-del" data-date="' + esc(x.date) + '">해제</button></td></tr>';
        }).join('') + '</tbody></table></div>';
    }
    var off = r.offDays || [];
    h += '<details style="margin:10px 0 14px;"><summary class="at-muted" style="cursor:pointer;font-size:13px;">' + r.year + '년 쉬는 날 ' + off.length + '일 보기 (주말 제외)</summary>' +
      '<div class="lv-wrap" style="margin-top:8px;"><table class="lv-table"><tbody>' + off.map(function (x) {
        return '<tr><td style="white-space:nowrap;">' + esc(x.date) + '</td><td>' + esc(x.name) + '</td><td class="num at-muted">' + esc(x.source) + '</td></tr>';
      }).join('') + '</tbody></table></div></details>';
    return h;
  }
  function saveHoliday(remove, date, btn) {
    var payload = remove ? { date: date, remove: true } : { date: $('lvHolDate').value, kind: $('lvHolKind').value, name: $('lvHolName').value.trim() };
    if (remove && !window.confirm(date + ' 지정을 해제할까요?')) return;
    app.setBusy(btn, true, '저장 중…');
    app.call('leave.holiday', payload).then(function (r) { app.toast(r.message); open(); })
      .catch(function (err) { app.setBusy(btn, false); if (err.code !== 'AUTH') app.toast(err.message, true); });
  }
  function decide(id, approve, btn) {
    var memoEl = $('lvMemo-' + id);
    var memo = memoEl ? memoEl.value.trim() : '';
    if (!approve && !memo) { app.toast('반려 사유를 입력하여 주십시오.', true); if (memoEl) memoEl.focus(); return; }
    app.setBusy(btn, true, '처리 중…');
    app.call('leave.decide', { id: id, decision: approve ? 'approve' : 'reject', memo: memo }).then(function (r) {
      app.toast(r.message); open(); app.refreshHomeIfStale(0);
    }).catch(function (err) { app.setBusy(btn, false); if (err.code !== 'AUTH') app.toast(err.message, true); });
  }
  function saveGrant(uid, btn) {
    app.setBusy(btn, true, '저장 중…');
    app.call('leave.setGrant', { userId: uid, year: st.admin.year, days: $('lvGrantDays').value, carry: $('lvGrantCarry').value, memo: $('lvGrantMemo').value })
      .then(function (r) { app.toast(r.message); st.editing = ''; open(); })
      .catch(function (err) { app.setBusy(btn, false); if (err.code !== 'AUTH') app.toast(err.message, true); });
  }

  root.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-action]') : null;
    if (!el || !root.contains(el)) return;
    var a = el.getAttribute('data-action');
    if (a === 'lv-tab') { st.tab = el.getAttribute('data-tab'); renderTabs(); open(); }
    else if (a === 'lv-kind') { st.kind = el.getAttribute('data-kind'); renderMy(); }
    else if (a === 'lv-submit') submit(el);
    else if (a === 'lv-cancel') {
      if (!window.confirm('이 연차 신청을 취소할까요?')) return;
      app.call('leave.cancel', { id: el.getAttribute('data-id') }).then(function (r) { app.toast(r.message); open(); app.refreshHomeIfStale(0); })
        .catch(function (err) { if (err.code !== 'AUTH') app.toast(err.message, true); });
    }
    else if (a === 'lv-approve') decide(el.getAttribute('data-id'), true, el);
    else if (a === 'lv-reject') decide(el.getAttribute('data-id'), false, el);
    else if (a === 'lv-edit') { st.editing = el.getAttribute('data-uid'); renderAdmin(); }
    else if (a === 'lv-save-grant') saveGrant(el.getAttribute('data-uid'), el);
    else if (a === 'lv-hol-save') saveHoliday(false, '', el);
    else if (a === 'lv-hol-del') saveHoliday(true, el.getAttribute('data-date'), el);
  });
  root.addEventListener('change', function (ev) { if (ev.target && (ev.target.id === 'lvStart' || ev.target.id === 'lvEnd')) updateDays(); });

  app.registerView('leave', { onShow: onShow });
})();

;

(function () {
  'use strict';
  var app = window.ModamApp;
  function $(id) { return document.getElementById(id); }
  var root = $('screen-notice');

  var KIND_SHORT = { '업무공지': '업무공지', '일간': '일간', '주간': '주간', '월간': '월간', '연간': '연간' };
  var KIND_LABEL = { '업무공지': '업무공지', '일간': '일간 요약', '주간': '주간 요약', '월간': '월간 요약', '연간': '연간 요약' };
  var KINDS = ['업무공지', '일간', '주간', '월간', '연간'];

  var st = {
    kind: 'ALL',        // 필터 칩
    lastUser: '',
    posts: [],
    counts: {},
    canManage: false,
    openComments: {},   // 글ID -> true
    form: null,         // { id, kind, period, title, body, pinned }
    pendingDelete: '',  // 'post:ID' | 'cmt:ID'
    busy: false
  };

  function user() { return app.getUser(); }
  function isAdmin() { return !!user() && user().role === '관리자'; }

  function kindsList() {
    var cfg = app.getConfig().notice || {};
    return (cfg.kinds && cfg.kinds.length) ? cfg.kinds : KINDS;
  }
  function kindLabel(k) {
    var cfg = app.getConfig().notice || {};
    var map = cfg.kindLabels || KIND_LABEL;
    return map[k] || KIND_LABEL[k] || k;
  }

  /* ---------- 화면 열기·목록 불러오기 ---------- */
  function onShow() {
    var u = user();
    if (!u) return;
    if (st.lastUser !== u.id) {
      st.lastUser = u.id;
      st.kind = 'ALL';
      st.openComments = {};
    }
    st.form = null;
    st.pendingDelete = '';
    load(false);
  }

  function load(silent) {
    if (!silent) $('ncList').innerHTML = '<div class="skel" aria-label="불러오는 중"><i></i><i></i><i></i></div>';
    return app.call('notice.list', { kind: st.kind || 'ALL' }).then(function (res) {
      st.posts = res.items || [];
      st.counts = res.counts || {};
      st.canManage = (res.canManage === true) || isAdmin();
      render();
    }).catch(function (err) {
      if (err.code !== 'AUTH') {
        app.toast(err.message, true);
        $('ncList').innerHTML = '<div class="empty">공지·요약을 불러오지 못했습니다.<br>' + app.esc(err.message || '') + '</div>';
      }
    });
  }

  /* ---------- 본문 렌더링 (줄바꿈·간단한 목록) ---------- */
  function renderBody(text) {
    var lines = String(text === null || text === undefined ? '' : text).replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
    var html = '';
    var inList = false;
    lines.forEach(function (raw) {
      var line = raw.replace(/\s+$/, '');
      var m = line.match(/^\s*([-*•·]|\d+[.)])\s+(.*)$/);
      if (m) {
        if (!inList) { html += '<ul class="nc-list">'; inList = true; }
        var marker = /^\d/.test(m[1]) ? (app.esc(m[1]) + ' ') : '• ';
        html += '<li>' + marker + app.esc(m[2]) + '</li>';
      } else {
        if (inList) { html += '</ul>'; inList = false; }
        if (line.trim() === '') {
          html += '<div class="nc-gap"></div>';
        } else if (/^#{1,3}\s+/.test(line)) {
          html += '<div class="nc-h">' + app.esc(line.replace(/^#{1,3}\s+/, '')) + '</div>';
        } else {
          html += '<div class="nc-p">' + app.esc(line) + '</div>';
        }
      }
    });
    if (inList) html += '</ul>';
    return '<div class="nc-body">' + html + '</div>';
  }

  /* ---------- 그리기 ---------- */
  function render() {
    renderChips();
    renderToolbar();
    renderForm();
    renderList();
  }

  function renderChips() {
    var html = '<button type="button" role="tab" aria-selected="' + (st.kind === 'ALL') + '" class="chip' +
      (st.kind === 'ALL' ? ' active' : '') + '" data-action="nc-filter" data-kind="ALL">전체' +
      '<span class="nc-chip-count">' + (st.counts.ALL || 0) + '</span></button>';
    kindsList().forEach(function (k) {
      html += '<button type="button" role="tab" aria-selected="' + (st.kind === k) + '" class="chip' +
        (st.kind === k ? ' active' : '') + '" data-action="nc-filter" data-kind="' + app.esc(k) + '">' +
        app.esc(KIND_SHORT[k] || k) + '<span class="nc-chip-count">' + (st.counts[k] || 0) + '</span></button>';
    });
    $('ncChips').innerHTML = html;
  }

  function renderToolbar() {
    if (!isAdmin() || st.form) { $('ncToolbar').innerHTML = ''; return; }
    $('ncToolbar').innerHTML = '<button type="button" class="btn primary block" id="ncNewBtn" data-action="nc-new">새 글 작성</button>';
  }

  function renderForm() {
    var f = st.form;
    if (!f) { $('ncFormBox').innerHTML = ''; return; }
    var kindOpts = kindsList().map(function (k) {
      return '<option value="' + app.esc(k) + '"' + (k === f.kind ? ' selected' : '') + '>' + app.esc(kindLabel(k)) + '</option>';
    }).join('');
    var editing = !!f.id;
    var h = '<div class="card form-card" id="ncFormCard">' +
      '<h2 class="sec-title">' + (editing ? '공지·요약 수정' : '새 공지·요약 작성') + '</h2>' +
      '<div class="field"><label for="ncKind">구분</label><select class="input" id="ncKind">' + kindOpts + '</select></div>' +
      '<div class="field"><label for="ncPeriod">기준일 · 기간라벨</label>' +
        '<input type="text" class="input" id="ncPeriod" maxlength="60" value="' + app.esc(f.period || '') + '" placeholder="예) 2026-12-20 / 12월 4주차 / 2026-12 / 2026" autocomplete="off"></div>' +
      '<p class="hint-inline">업무공지 2026-12-20 · 일간 2026-12-20 · 주간 12월 4주차 · 월간 2026-12 · 연간 2026. 비워 두면 오늘 기준으로 채워집니다.</p>' +
      '<div class="field"><label for="ncTitle">제목</label>' +
        '<input type="text" class="input" id="ncTitle" maxlength="120" value="' + app.esc(f.title || '') + '" placeholder="제목을 입력하세요" autocomplete="off"></div>' +
      '<div class="field"><label for="ncBody">본문</label>' +
        '<textarea class="input nc-form-body" id="ncBody" maxlength="10000" placeholder="본문을 입력하세요.&#10;줄바꿈은 그대로 보이고, 줄 앞에 - 를 붙이면 목록으로 그려집니다.">' + app.esc(f.body || '') + '</textarea></div>' +
      '<label class="nc-check"><input type="checkbox" id="ncPinned"' + (f.pinned ? ' checked' : '') + '> 상단에 고정 (중요 공지 맨 위)</label>' +
      '<div class="nc-form-actions">' +
        '<button type="button" class="btn primary" id="ncSaveBtn" data-action="nc-save">' + (editing ? '수정 저장' : '등록') + '</button>' +
        '<button type="button" class="btn" data-action="nc-form-cancel">취소</button>' +
      '</div></div>';
    $('ncFormBox').innerHTML = h;
  }

  function kindClass(k) {
    return ({ '업무공지': '공지', '일간': '일간', '주간': '주간', '월간': '월간', '연간': '연간' })[k] || '공지';
  }

  function renderList() {
    if (!st.posts.length) {
      $('ncList').innerHTML = '<div class="empty">' +
        (st.kind === 'ALL' ? '아직 등록된 공지·요약이 없습니다.' : '이 구분의 공지·요약이 없습니다.') +
        '</div>';
      return;
    }
    var html = '<div class="list-grid">';
    st.posts.forEach(function (p) { html += postCardHtml(p); });
    html += '</div>';
    $('ncList').innerHTML = html;
  }

  function postCardHtml(p) {
    var badges = '<span class="badge nc-kind nc-kind-' + app.esc(kindClass(p.kind)) + '">' + app.esc(kindLabel(p.kind)) + '</span>';
    if (p.pinned) badges += '<span class="badge nc-pin">★ 상단고정</span>';
    if (p.sourceIsClaude) badges += '<span class="badge nc-claude">클로드정리</span>';

    var metaParts = [];
    if (p.author) metaParts.push(p.author);
    if (p.createdAt) metaParts.push(p.createdAt);
    if (p.updatedAt) metaParts.push('수정 ' + p.updatedAt);
    if (p.period) metaParts.push('기준 ' + p.period);

    var open = !!st.openComments[p.id];
    var h = '<article class="item nc-card' + (p.pinned ? ' nc-pinned' : '') + '" data-id="' + app.esc(p.id) + '">';
    h += '<div class="item-head"><div class="item-title">' + app.esc(p.title) + '</div><div class="badges">' + badges + '</div></div>';
    if (metaParts.length) h += '<div class="nc-meta">' + app.esc(metaParts.join(' · ')) + '</div>';
    h += renderBody(p.body);

    if (isAdmin()) {
      if (st.pendingDelete === 'post:' + p.id) {
        h += '<div class="panel nc-confirm"><p class="panel-note">이 글을 삭제할까요? 목록에서 숨겨집니다. (시트의 행은 남고 되돌릴 수 있습니다)</p>' +
          '<div class="panel-actions">' +
          '<button type="button" class="btn danger" data-action="nc-delete-confirm" data-type="post" data-id="' + app.esc(p.id) + '">삭제 확인</button>' +
          '<button type="button" class="btn" data-action="nc-cancel">취소</button></div></div>';
      } else {
        h += '<div class="item-actions nc-admin-actions">' +
          '<button type="button" class="btn small" data-action="nc-pin" data-id="' + app.esc(p.id) + '" data-pinned="' + (p.pinned ? '0' : '1') + '">' + (p.pinned ? '고정 해제' : '상단 고정') + '</button>' +
          '<button type="button" class="btn small" data-action="nc-edit" data-id="' + app.esc(p.id) + '">수정</button>' +
          '<button type="button" class="btn small danger-outline" data-action="nc-delete" data-type="post" data-id="' + app.esc(p.id) + '">삭제</button>' +
          '</div>';
      }
    }

    h += '<div class="nc-comment-head"><button type="button" class="link-btn" data-action="nc-toggle-comments" data-id="' + app.esc(p.id) + '">댓글 ' + (p.commentCount || 0) + (open ? ' ▲' : ' ▼') + '</button></div>';
    if (open) h += commentsHtml(p);
    h += '</article>';
    return h;
  }

  function commentsHtml(p) {
    var h = '<div class="nc-comments">';
    if (!p.comments || !p.comments.length) h += '<p class="nc-no-comment">아직 댓글이 없습니다. 첫 메모를 남겨 보세요.</p>';
    (p.comments || []).forEach(function (c) {
      var delHtml = '';
      if (c.canDelete) {
        if (st.pendingDelete === 'cmt:' + c.id) {
          delHtml = '<span class="nc-cmt-confirm">' +
            '<button type="button" class="btn small danger" data-action="nc-delete-confirm" data-type="comment" data-id="' + app.esc(c.id) + '">삭제 확인</button>' +
            '<button type="button" class="btn small" data-action="nc-cancel">취소</button></span>';
        } else {
          delHtml = '<button type="button" class="btn small nc-cmt-del" data-action="nc-delete" data-type="comment" data-id="' + app.esc(c.id) + '">삭제</button>';
        }
      }
      h += '<div class="nc-cmt" data-id="' + app.esc(c.id) + '">' +
        '<div class="nc-cmt-top"><b>' + app.esc(c.name) + '</b>' + (c.own ? '<span class="nc-me">나</span>' : '') +
        '<span class="nc-cmt-time">' + app.esc(c.createdAt) + '</span>' + delHtml + '</div>' +
        '<div class="nc-cmt-text">' + app.esc(c.text).replace(/\n/g, '<br>') + '</div>' +
        '</div>';
    });
    h += '<div class="nc-cmt-form">' +
      '<textarea class="input nc-cmt-input" id="ncCmtInput-' + app.esc(p.id) + '" maxlength="500" rows="2" placeholder="메모·코멘트를 남겨 주십시오"></textarea>' +
      '<button type="button" class="btn primary small" data-action="nc-comment-add" data-id="' + app.esc(p.id) + '">댓글 등록</button>' +
      '</div>';
    h += '</div>';
    return h;
  }

  /* ---------- 동작 ---------- */
  function findPost(id) {
    for (var i = 0; i < st.posts.length; i++) if (st.posts[i].id === id) return st.posts[i];
    return null;
  }

  function openNewForm() {
    var k = (st.kind && st.kind !== 'ALL') ? st.kind : '업무공지';
    st.pendingDelete = '';
    st.form = { id: '', kind: k, period: '', title: '', body: '', pinned: false };
    render();
    scrollTop();
  }

  function openEditForm(id) {
    var p = findPost(id);
    if (!p) return;
    st.pendingDelete = '';
    st.form = { id: p.id, kind: p.kind, period: p.period, title: p.title, body: p.body, pinned: !!p.pinned };
    st.openComments[id] = false;
    render();
    scrollTop();
  }

  function scrollTop() {
    try { if (window.scrollTo) window.scrollTo(0, 0); } catch (e) {}
  }

  function saveForm(btn) {
    var f = st.form;
    if (!f || st.busy) return;
    var payload = {
      id: f.id || '',
      kind: $('ncKind') ? $('ncKind').value : f.kind,
      period: $('ncPeriod') ? String($('ncPeriod').value || '').trim() : '',
      title: $('ncTitle') ? String($('ncTitle').value || '').trim() : '',
      body: $('ncBody') ? String($('ncBody').value || '') : '',
      pinned: !!($('ncPinned') && $('ncPinned').checked)
    };
    if (!payload.kind) { app.toast('구분을 선택하여 주십시오.', true); return; }
    if (!payload.title) { app.toast('제목을 입력하여 주십시오.', true); if ($('ncTitle')) $('ncTitle').focus(); return; }
    if (!payload.body || !payload.body.trim()) { app.toast('본문을 입력하여 주십시오.', true); if ($('ncBody')) $('ncBody').focus(); return; }

    st.busy = true;
    app.setBusy(btn, true, '저장 중…');
    app.call('notice.save', payload).then(function (res) {
      st.busy = false;
      st.form = null;
      app.toast(res.message || (payload.id ? '글을 수정했습니다.' : '글을 등록했습니다.'));
      return load(false);
    }).catch(function (err) {
      st.busy = false;
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function togglePin(id, pinned) {
    app.call('notice.setPin', { id: id, pinned: pinned }).then(function (res) {
      app.toast(res.message || (pinned ? '상단에 고정했습니다.' : '고정을 풀었습니다.'));
      return load(true);
    }).catch(function (err) {
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function confirmDelete(type, id, btn) {
    var action = type === 'comment' ? 'notice.comment.delete' : 'notice.delete';
    app.setBusy(btn, true, '삭제 중…');
    app.call(action, { id: id }).then(function (res) {
      st.pendingDelete = '';
      app.toast(res.message || '삭제했습니다.');
      return load(true);
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function addComment(postId, btn) {
    var input = $('ncCmtInput-' + postId);
    var text = input ? String(input.value || '').trim() : '';
    if (!text) { app.toast('댓글 내용을 입력하여 주십시오.', true); if (input) input.focus(); return; }
    app.setBusy(btn, true, '등록 중…');
    app.call('notice.comment.add', { postId: postId, text: text }).then(function (res) {
      st.openComments[postId] = true;
      app.toast(res.message || '댓글을 남겼습니다.');
      return load(true);
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  /* ---------- 이벤트 ---------- */
  function findAction(node) {
    var el = node;
    while (el && el !== root) {
      if (el.getAttribute && el.getAttribute('data-action')) return el;
      el = el.parentNode;
    }
    return null;
  }

  root.addEventListener('click', function (ev) {
    var el = findAction(ev.target);
    if (!el) return;
    var action = el.getAttribute('data-action');
    var id = el.getAttribute('data-id');
    var type = el.getAttribute('data-type');

    if (action === 'nc-filter') {
      st.kind = el.getAttribute('data-kind') || 'ALL';
      st.pendingDelete = '';
      load(false);
    } else if (action === 'nc-new') {
      openNewForm();
    } else if (action === 'nc-edit') {
      openEditForm(id);
    } else if (action === 'nc-form-cancel') {
      st.form = null;
      render();
    } else if (action === 'nc-save') {
      saveForm(el);
    } else if (action === 'nc-pin') {
      togglePin(id, el.getAttribute('data-pinned') === '1');
    } else if (action === 'nc-delete') {
      st.pendingDelete = (type === 'comment' ? 'cmt:' : 'post:') + id;
      render();
    } else if (action === 'nc-delete-confirm') {
      confirmDelete(type || 'post', id, el);
    } else if (action === 'nc-cancel') {
      st.pendingDelete = '';
      render();
    } else if (action === 'nc-toggle-comments') {
      st.openComments[id] = !st.openComments[id];
      st.pendingDelete = '';
      render();
    } else if (action === 'nc-comment-add') {
      addComment(id, el);
    }
  });

  app.registerView('notice', { onShow: onShow });
})();

;

(function () {
  'use strict';
  var app = window.ModamApp;
  function $(id) { return document.getElementById(id); }
  var root = $('screen-overtime');

  var st = {
    subtab: '',
    stats: null,
    pending: [],
    history: [],
    months: [],
    mine: [],
    historyMonth: '',
    historyStatus: 'ALL',
    openPanel: null,     // { type: 'approve' | 'reject' | 'edit' | 'correct', id: '...' }
    applyMode: 'pre',    // 'pre' 사전 신청 | 'post' 사후 신청
    applyKind: '',
    busy: false
  };

  function user() { return app.getUser(); }
  function isAdmin() { return !!user() && user().role === '관리자'; }
  function cfg() {
    var c = app.getConfig().overtime || {};
    return {
      kinds: c.kinds || ['연장', '야간', '주말·공휴일', '야간+연장', '야간+주말·공휴일'],
      postFactLimitHours: c.postFactLimitHours || 72
    };
  }

  /* ---------- 화면 열기 ---------- */
  function onShow() {
    if (!user()) return;
    if (!st.applyKind) st.applyKind = cfg().kinds[0];
    populateKindChips();
    if (!isAdmin()) {
      if (st.subtab !== 'apply' && st.subtab !== 'mine') st.subtab = 'apply';
      $('otStats').classList.add('hidden');
      $('otSubtabs').classList.remove('hidden');
      renderSubtabs();
      if (st.subtab === 'apply') showApply();
      else loadMine();
    } else {
      if (st.subtab !== 'pending' && st.subtab !== 'history') st.subtab = 'pending';
      $('otStats').classList.remove('hidden');
      $('otApplySection').classList.add('hidden');
      if (!st.historyMonth) st.historyMonth = app.todayKst().substring(0, 7);
      renderSubtabs();
      if (st.subtab === 'pending') loadDashboard();
      else loadHistoryTab();
    }
  }

  function subTabBtn(key, label, count) {
    var active = st.subtab === key;
    var badge = count ? '<span class="tab-count">' + count + '</span>' : '';
    return '<button type="button" role="tab" aria-selected="' + active + '" class="subtab-btn' +
      (active ? ' active' : '') + '" data-action="ot-subtab" data-subtab="' + key + '">' + label + badge + '</button>';
  }

  function renderSubtabs() {
    if (!isAdmin()) {
      $('otSubtabs').innerHTML = subTabBtn('apply', '신청') + subTabBtn('mine', '내 신청');
    } else {
      var pc = st.stats ? st.stats.pendingCount : 0;
      $('otSubtabs').innerHTML = subTabBtn('pending', '승인 대기', pc) + subTabBtn('history', '전체 이력');
    }
  }

  function setViewLoading() {
    $('otApplySection').classList.add('hidden');
    $('otView').classList.remove('hidden');
    $('otView').innerHTML = '<div class="skel" aria-label="불러오는 중"><i></i><i></i><i></i></div>';
  }

  /* ---------- 직원: 신청 폼 ---------- */
  function populateKindChips() {
    var kinds = cfg().kinds;
    $('otKindChips').innerHTML = kinds.map(function (k) {
      return '<button type="button" class="chip' + (k === st.applyKind ? ' active' : '') +
        '" data-action="ot-kind" data-kind="' + app.esc(k) + '">' + app.esc(k) + '</button>';
    }).join('');
  }

  function showApply() {
    st.openPanel = null;
    $('otView').classList.add('hidden');
    $('otView').innerHTML = '';
    $('otApplySection').classList.remove('hidden');
    if (!$('otDate').value) $('otDate').value = app.todayKst();
    updateApplyUI();
  }

  function updateApplyUI() {
    var post = st.applyMode === 'post';
    var segs = root.querySelectorAll('.seg-btn');
    for (var i = 0; i < segs.length; i++) {
      segs[i].classList.toggle('active', segs[i].getAttribute('data-mode') === st.applyMode);
    }
    var chips = root.querySelectorAll('#otKindChips .chip');
    for (var j = 0; j < chips.length; j++) {
      chips[j].classList.toggle('active', chips[j].getAttribute('data-kind') === st.applyKind);
    }
    $('otApplyHint').textContent = post
      ? '이미 일한 근무를 뒤늦게 올리는 신청입니다. 실제 시작·종료 시각이 꼭 들어가고, 근무가 끝난 뒤 ' +
        cfg().postFactLimitHours + '시간 안에 넣어야 합니다.'
      : '근무 전에 미리 올리는 신청입니다. 대표가 승인하면 승인자와 승인 시각이 기록에 남습니다.';
    $('otStartLabel').textContent = post ? '실제 시작' : '시작 예정';
    $('otEndLabel').textContent = post ? '실제 종료' : '종료 예정';
    $('otDateLabel').textContent = post ? '근무일 (일이 시작된 날)' : '근무일';
    updateOvernightHint();
  }

  function updateOvernightHint() {
    var s = $('otStart').value;
    var e = $('otEnd').value;
    $('otOvernightHint').textContent = (s && e && e < s)
      ? '종료 시각이 시작 시각보다 이르면 다음 날 끝난 것으로 계산합니다.'
      : '';
  }

  function submitApply(btn) {
    if (st.busy) return;
    var payload = {
      isPost: st.applyMode === 'post',
      kind: st.applyKind,
      workDate: $('otDate').value,
      start: $('otStart').value,
      end: $('otEnd').value,
      reason: ($('otReason').value || '').trim()
    };
    if (!payload.kind) { app.toast('근무 종류를 선택하여 주십시오.', true); return; }
    if (!payload.workDate) { app.toast('근무일을 선택하여 주십시오.', true); return; }
    if (!payload.start || !payload.end) {
      app.toast((payload.isPost ? '실제' : '예정') + ' 시작·종료 시각을 입력하여 주십시오.', true);
      return;
    }
    if (payload.start === payload.end) { app.toast('시작 시각과 종료 시각이 같을 수 없습니다.', true); return; }
    if (!payload.reason) { app.toast('사유를 입력하여 주십시오.', true); $('otReason').focus(); return; }

    st.busy = true;
    app.setBusy(btn, true, '제출 중…');
    app.call('overtime.submit', payload).then(function (res) {
      st.busy = false;
      app.setBusy(btn, false);
      app.toast(res.message || '신청이 접수되었습니다.');
      $('otReason').value = '';
      $('otStart').value = '';
      $('otEnd').value = '';
      st.subtab = 'mine';
      st.openPanel = null;
      renderSubtabs();
      loadMine();
    }).catch(function (err) {
      st.busy = false;
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  /* ---------- 직원: 내 신청 ---------- */
  function loadMine() {
    setViewLoading();
    return app.call('overtime.myList', {}).then(function (res) {
      st.mine = res.items || [];
      renderMine();
    }).catch(function (err) {
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function renderMine() {
    var view = $('otView');
    $('otApplySection').classList.add('hidden');
    view.classList.remove('hidden');
    if (!st.mine.length) {
      view.innerHTML = '<div class="empty">아직 신청한 내역이 없습니다.<br>위의 「신청」에서 연장·야간·주말 근무를 등록하여 주십시오.</div>';
      return;
    }
    var html = '<div class="list-grid">';
    st.mine.forEach(function (a) {
      var editable = (a.status === '대기' || a.status === '사후신청') && a.userId === user().id;
      var open = st.openPanel && st.openPanel.type === 'edit' && st.openPanel.id === a.id;
      var extra = '';
      if (editable && !open) {
        extra += '<div class="item-actions"><button type="button" class="btn small" data-action="ot-open-edit" data-id="' +
          app.esc(a.id) + '">수정</button></div>';
      }
      if (open) extra += editPanelHtml(a);
      if (stampable(a)) extra += stampButtonsHtml(a);
      html += appCardHtml(a, false, extra);
    });
    html += '</div>';
    view.innerHTML = html;
  }

  function editPanelHtml(a) {
    var isPost = a.status === '사후신청';
    var kinds = cfg().kinds;
    var kindOpts = kinds.map(function (k) {
      return '<option value="' + app.esc(k) + '"' + (k === a.kind ? ' selected' : '') + '>' + app.esc(k) + '</option>';
    }).join('');
    var s = isPost ? a.actualStart : a.planStart;
    var e = isPost ? a.actualEnd : a.planEnd;
    return '<div class="panel">' +
      '<div class="field"><label for="otEdKind">근무 종류</label><select class="input" id="otEdKind">' + kindOpts + '</select></div>' +
      '<div class="field"><label for="otEdDate">근무일</label><input type="date" class="input" id="otEdDate" value="' + app.esc(a.workDate) + '"></div>' +
      '<div class="row2">' +
        '<div class="field"><label for="otEdStart">' + (isPost ? '실제 시작' : '시작 예정') + '</label><input type="time" class="input" id="otEdStart" value="' + app.esc(s) + '"></div>' +
        '<div class="field"><label for="otEdEnd">' + (isPost ? '실제 종료' : '종료 예정') + '</label><input type="time" class="input" id="otEdEnd" value="' + app.esc(e) + '"></div>' +
      '</div>' +
      '<div class="field"><label for="otEdReason">사유</label><input type="text" class="input" id="otEdReason" maxlength="120" value="' + app.esc(a.reason) + '"></div>' +
      '<div class="panel-actions">' +
        '<button type="button" class="btn primary" data-action="ot-save-edit" data-id="' + app.esc(a.id) + '" data-post="' + (isPost ? '1' : '0') + '">저장</button>' +
        '<button type="button" class="btn" data-action="ot-close-panel">취소</button>' +
      '</div></div>';
  }

  function saveEdit(id, btn) {
    var payload = {
      id: id,
      kind: $('otEdKind').value,
      workDate: $('otEdDate').value,
      start: $('otEdStart').value,
      end: $('otEdEnd').value,
      reason: ($('otEdReason').value || '').trim()
    };
    if (!payload.start || !payload.end) { app.toast('시작·종료 시각을 모두 입력하여 주십시오.', true); return; }
    if (payload.start === payload.end) { app.toast('시작 시각과 종료 시각이 같을 수 없습니다.', true); return; }
    if (!payload.reason) { app.toast('사유를 입력하여 주십시오.', true); return; }
    app.setBusy(btn, true, '저장 중…');
    app.call('overtime.update', payload).then(function (res) {
      app.toast(res.message || '수정했습니다.');
      st.openPanel = null;
      loadMine();
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  /* ---------- 관리자: 대시보드·승인 대기 ---------- */
  function loadDashboard() {
    return app.call('overtime.dashboard', {}).then(function (res) {
      st.stats = res.stats;
      st.pending = res.pending || [];
      st.months = res.months || [];
      renderStats();
      renderSubtabs();
      if (st.subtab === 'pending') renderPending();
    }).catch(function (err) {
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function renderStats() {
    if (!st.stats) return;
    $('otStatCount').textContent = st.stats.approvedCount;
    $('otStatTime').textContent = app.fmtDuration(st.stats.approvedMinutes);
    $('otStatPending').textContent = st.stats.pendingCount;
    var m = st.stats.month || '';
    $('otStatMonth').textContent = /^\d{4}-\d{2}$/.test(m)
      ? ('기준: ' + m.substring(0, 4) + '년 ' + m.substring(5, 7) + '월 근무일 기준')
      : '';
  }

  function renderPending() {
    var view = $('otView');
    $('otApplySection').classList.add('hidden');
    view.classList.remove('hidden');
    if (!st.pending.length) {
      view.innerHTML = '<div class="empty">처리할 신청이 없습니다.</div>';
      return;
    }
    var html = '<div class="list-grid">';
    st.pending.forEach(function (a) {
      var p = st.openPanel;
      var open = p && p.id === a.id && (p.type === 'approve' || p.type === 'reject');
      var extra = '';
      if (!open) {
        extra = '<div class="item-actions">' +
          '<button type="button" class="btn ok" data-action="ot-open-approve" data-id="' + app.esc(a.id) + '">승인</button>' +
          '<button type="button" class="btn danger-outline" data-action="ot-open-reject" data-id="' + app.esc(a.id) + '">반려</button>' +
          '</div>';
      } else if (p.type === 'approve') {
        extra = '<div class="panel">' +
          '<div class="field"><label for="otApMemo">메모 (선택)</label><input type="text" class="input" id="otApMemo" maxlength="200" placeholder="예) 납품 마감 건"></div>' +
          '<p class="panel-note">승인하면 승인자와 승인 시각이 기록되고, 그 뒤에는 수정할 수 없습니다.</p>' +
          '<div class="panel-actions">' +
            '<button type="button" class="btn ok" data-action="ot-confirm-approve" data-id="' + app.esc(a.id) + '">승인 확정</button>' +
            '<button type="button" class="btn" data-action="ot-close-panel">취소</button>' +
          '</div></div>';
      } else {
        extra = '<div class="panel">' +
          '<div class="field"><label for="otRjReason">반려 사유 (필수)</label><input type="text" class="input" id="otRjReason" maxlength="200" placeholder="예) 사전 협의되지 않은 시간"></div>' +
          '<div class="panel-actions">' +
            '<button type="button" class="btn danger" data-action="ot-confirm-reject" data-id="' + app.esc(a.id) + '">반려 확정</button>' +
            '<button type="button" class="btn" data-action="ot-close-panel">취소</button>' +
          '</div></div>';
      }
      html += appCardHtml(a, true, extra);
    });
    html += '</div>';
    view.innerHTML = html;
  }

  function confirmApprove(id, btn) {
    var memo = ($('otApMemo') ? $('otApMemo').value : '').trim();
    app.setBusy(btn, true, '승인 중…');
    app.call('overtime.approve', { id: id, memo: memo }).then(function (res) {
      app.toast(res.message || '승인했습니다.');
      st.openPanel = null;
      return loadDashboard();
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function confirmReject(id, btn) {
    var reason = ($('otRjReason') ? $('otRjReason').value : '').trim();
    if (!reason) {
      app.toast('반려 사유를 입력하여 주십시오.', true);
      if ($('otRjReason')) $('otRjReason').focus();
      return;
    }
    app.setBusy(btn, true, '반려 중…');
    app.call('overtime.reject', { id: id, reason: reason }).then(function (res) {
      app.toast(res.message || '반려했습니다.');
      st.openPanel = null;
      return loadDashboard();
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  /* ---------- 관리자: 전체 이력·정정 ---------- */
  function loadHistoryTab() {
    setViewLoading();
    return app.call('overtime.history', { month: st.historyMonth || 'ALL', status: st.historyStatus || 'ALL' }).then(function (res) {
      st.history = res.items || [];
      if (res.months) st.months = res.months;
      renderHistory();
    }).catch(function (err) {
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function historyMonthOptions() {
    var months = (st.months || []).slice();
    var cur = st.historyMonth || app.todayKst().substring(0, 7);
    if (months.indexOf(cur) < 0) months.push(cur);
    months.sort().reverse();
    var html = '<option value="ALL"' + (cur === 'ALL' ? ' selected' : '') + '>전체 월</option>';
    html += months.map(function (m) {
      var label = /^\d{4}-\d{2}$/.test(m) ? (m.substring(0, 4) + '년 ' + m.substring(5, 7) + '월') : m;
      return '<option value="' + app.esc(m) + '"' + (m === cur ? ' selected' : '') + '>' + app.esc(label) + '</option>';
    }).join('');
    return html;
  }

  function historyStatusOptions() {
    var list = ['대기', '사후신청', '승인', '사후승인', '반려'];
    var cur = st.historyStatus || 'ALL';
    var html = '<option value="ALL"' + (cur === 'ALL' ? ' selected' : '') + '>전체 상태</option>';
    html += list.map(function (s) {
      return '<option value="' + app.esc(s) + '"' + (cur === s ? ' selected' : '') + '>' + app.esc(s) + '</option>';
    }).join('');
    return html;
  }

  function renderHistory() {
    var view = $('otView');
    $('otApplySection').classList.add('hidden');
    view.classList.remove('hidden');
    var html = '<div class="filters">' +
      '<div><label class="flabel" for="otHistMonth">근무월</label><select class="input" id="otHistMonth">' + historyMonthOptions() + '</select></div>' +
      '<div><label class="flabel" for="otHistStatus">상태</label><select class="input" id="otHistStatus">' + historyStatusOptions() + '</select></div>' +
      '</div>' +
      '<div class="export-row">' +
      '<button type="button" class="btn small" data-action="ot-export" data-month="' + app.esc(st.historyMonth || 'ALL') + '">표시 중 목록 CSV</button>' +
      '<button type="button" class="btn small" data-action="ot-export" data-month="ALL">전체 CSV</button>' +
      '</div>';
    if (!st.history.length) {
      html += '<div class="empty">조건에 맞는 신청 내역이 없습니다.</div>';
    } else {
      html += '<div class="list-grid">';
      st.history.forEach(function (a) {
        var terminal = a.status === '승인' || a.status === '사후승인' || a.status === '반려';
        var open = st.openPanel && st.openPanel.type === 'correct' && st.openPanel.id === a.id;
        var extra = '';
        if (terminal && !open) {
          extra += '<div class="item-actions"><button type="button" class="btn small" data-action="ot-open-correct" data-id="' +
            app.esc(a.id) + '">정정</button></div>';
        }
        if (open) extra += correctionPanelHtml(a);
        html += appCardHtml(a, true, extra);
      });
      html += '</div>';
    }
    view.innerHTML = html;
  }

  function isActualOnlyRow(a) {
    return a.status === '사후승인' || a.status === '사후신청' ||
      ((!a.planStart && !a.planEnd) && (!!a.actualStart || !!a.actualEnd));
  }

  function correctionPanelHtml(a) {
    var actualOnly = isActualOnlyRow(a);
    var kinds = cfg().kinds;
    var kindOpts = kinds.map(function (k) {
      return '<option value="' + app.esc(k) + '"' + (k === a.kind ? ' selected' : '') + '>' + app.esc(k) + '</option>';
    }).join('');
    var h = '<div class="panel">' +
      '<p class="panel-note">원본 ' + app.esc(a.id) + ' 은 그대로 남고, 아래 내용으로 새 정정 행이 추가됩니다.</p>' +
      '<div class="field"><label for="otCoKind">근무 종류</label><select class="input" id="otCoKind">' + kindOpts + '</select></div>' +
      '<div class="field"><label for="otCoDate">근무일</label><input type="date" class="input" id="otCoDate" value="' + app.esc(a.workDate) + '"></div>';
    if (actualOnly) {
      h += '<div class="row2">' +
        '<div class="field"><label for="otCoActualStart">실제 시작</label><input type="time" class="input" id="otCoActualStart" value="' + app.esc(a.actualStart) + '"></div>' +
        '<div class="field"><label for="otCoActualEnd">실제 종료</label><input type="time" class="input" id="otCoActualEnd" value="' + app.esc(a.actualEnd) + '"></div>' +
        '</div>';
    } else {
      h += '<div class="row2">' +
        '<div class="field"><label for="otCoStart">시작 예정</label><input type="time" class="input" id="otCoStart" value="' + app.esc(a.planStart) + '"></div>' +
        '<div class="field"><label for="otCoEnd">종료 예정</label><input type="time" class="input" id="otCoEnd" value="' + app.esc(a.planEnd) + '"></div>' +
        '</div>';
      if (a.actualStart || a.actualEnd) {
        h += '<div class="row2">' +
          '<div class="field"><label for="otCoActualStart">실제 시작 (선택)</label><input type="time" class="input" id="otCoActualStart" value="' + app.esc(a.actualStart) + '"></div>' +
          '<div class="field"><label for="otCoActualEnd">실제 종료 (선택)</label><input type="time" class="input" id="otCoActualEnd" value="' + app.esc(a.actualEnd) + '"></div>' +
          '</div>';
      }
    }
    h += '<div class="field"><label for="otCoReason">사유</label><input type="text" class="input" id="otCoReason" maxlength="120" value="' + app.esc(a.reason) + '"></div>' +
      '<div class="field"><label for="otCoWhy">정정 사유 (필수)</label><input type="text" class="input" id="otCoWhy" maxlength="200" placeholder="예) 종료 시각 오기 입력 정정"></div>' +
      '<div class="panel-actions">' +
        '<button type="button" class="btn primary" data-action="ot-confirm-correct" data-id="' + app.esc(a.id) + '">정정 반영</button>' +
        '<button type="button" class="btn" data-action="ot-close-panel">취소</button>' +
      '</div></div>';
    return h;
  }

  function confirmCorrect(id, btn) {
    var why = ($('otCoWhy').value || '').trim();
    if (!why) { app.toast('정정 사유를 입력하여 주십시오.', true); $('otCoWhy').focus(); return; }
    var payload = {
      id: id,
      kind: $('otCoKind').value,
      workDate: $('otCoDate').value,
      reason: ($('otCoReason').value || '').trim(),
      correctionReason: why,
      start: $('otCoStart') ? $('otCoStart').value : '',
      end: $('otCoEnd') ? $('otCoEnd').value : '',
      actualStart: $('otCoActualStart') ? $('otCoActualStart').value : '',
      actualEnd: $('otCoActualEnd') ? $('otCoActualEnd').value : ''
    };
    app.setBusy(btn, true, '반영 중…');
    app.call('overtime.correct', payload).then(function (res) {
      app.toast(res.message || '정정을 반영했습니다.');
      st.openPanel = null;
      return loadDashboard().then(loadHistoryTab);
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  /* ---------- CSV 다운로드 ---------- */
  function exportCsv(month, btn) {
    app.setBusy(btn, true, '만드는 중…');
    app.call('overtime.export', { month: month || 'ALL' }).then(function (res) {
      app.setBusy(btn, false);
      var blob = new Blob(['\uFEFF' + res.csv], { type: 'text/csv;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = res.filename || '모담_근무승인.csv';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        try { document.body.removeChild(a); } catch (e) {}
        try { URL.revokeObjectURL(url); } catch (e2) {}
      }, 1500);
      app.toast('CSV 파일을 만들었습니다. 기기에 저장되면 엑셀에서 열 수 있습니다.');
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  /* ---------- 기록 카드(공통) ---------- */
  function statusBadge(status) {
    if (status === '승인' || status === '사후승인') return '<span class="badge ok">' + app.esc(status) + '</span>';
    if (status === '반려') return '<span class="badge reject">반려</span>';
    return '<span class="badge pending">' + app.esc(status) + '</span>';
  }

  function appCardHtml(a, showName, extra) {
    var badges = '';
    if (a.originId) badges += '<span class="badge tag">정정</span>';
    if (a.superseded) badges += '<span class="badge tag">정정됨</span>';
    badges += statusBadge(a.status);

    var title = (showName ? app.esc(a.name) + ' · ' : '') +
      app.esc(app.koDate(a.workDate)) + ' · ' + app.esc(a.kind);

    var lines = [];
    if (a.planStart && a.planEnd) {
      lines.push('예정 ' + app.esc(a.planStart) + ' ~ ' + app.esc(a.planEnd) + (a.planEnd <= a.planStart ? ' (다음 날)' : ''));
    }
    if (a.actualStart && a.actualEnd) {
      lines.push('실제 ' + app.esc(a.actualStart) + ' ~ ' + app.esc(a.actualEnd) + (a.actualEnd <= a.actualStart ? ' (다음 날)' : ''));
    }
    var timeHtml = lines.length
      ? '<div class="item-times">' + lines.join('<br>') +
        '<br><span class="item-dur">근무시간 ' + app.esc(app.fmtDuration(a.durationMinutes)) + '</span></div>'
      : '';

    var meta = [];
    meta.push('<div><dt>' + (a.originId ? '정정' : '신청') + '</dt><dd>' + app.esc(a.appliedAt || '-') + '</dd></div>');
    if (a.status === '승인' || a.status === '사후승인' || a.status === '반려') {
      var label = a.status === '반려' ? '처리' : (a.originId ? '확정' : '승인');
      meta.push('<div><dt>' + label + '</dt><dd>' + app.esc(a.approver || '-') + ' · ' + app.esc(a.approvedAt || '-') + '</dd></div>');
    } else {
      meta.push('<div><dt>처리</dt><dd>대표 승인 대기 중</dd></div>');
    }
    if (a.originId) meta.push('<div><dt>원본</dt><dd>' + app.esc(a.originId) + '</dd></div>');

    var memo = '';
    if (a.memo) {
      memo = '<div class="memo' + (a.status === '반려' ? ' reject' : '') + '">' +
        (a.status === '반려' ? '반려 사유: ' : '') + app.esc(a.memo) + '</div>';
    }

    return '<article class="item" data-id="' + app.esc(a.id) + '">' +
      '<div class="item-head"><div class="item-title">' + title + '</div><div class="badges">' + badges + '</div></div>' +
      timeHtml + realRecordHtml(a) +
      '<div class="item-reason">사유: ' + app.esc(a.reason) + '</div>' +
      '<dl class="meta">' + meta.join('') + '</dl>' +
      memo +
      (extra || '') +
      '</article>';
  }

  /* ---------- 실제 기록 대조: 연장 시작·종료 위치 기록 + 그날 출퇴근 ---------- */
  function verdictShort(v) {
    v = v || '';
    if (!v) return '';
    var warn = v !== '사무실' && v !== '외부근무';
    return ' <span class="' + (warn ? 'ot-real-warn' : 'ot-real-ok') + '">' + app.esc(v) + '</span>';
  }
  function hhmm(t) { t = t || ''; return t.length >= 16 ? t.substring(11, 16) : t; }

  function realRecordHtml(a) {
    var lines = [];
    var s = a.stamps || {};
    if (a.status === '승인' || s.start || s.end) {
      var st1 = s.start ? '시작 ' + app.esc(hhmm(s.start.time)) + verdictShort(s.start.verdict) : '시작 <span class="ot-real-warn">미기록</span>';
      var st2 = s.end ? '종료 ' + app.esc(hhmm(s.end.time)) + verdictShort(s.end.verdict) : '종료 <span class="ot-real-warn">미기록</span>';
      lines.push('연장근무 기록: ' + st1 + ' · ' + st2);
    }
    var c = a.dayClock;
    if (c && c.segments && c.segments.length > 1) {
      lines.push('그날 출퇴근(구간별): ' + c.segments.map(function (g) {
        return g.segment + '회차 ' + app.esc(g.checkIn || '-') + verdictShort(g.inVerdict) + ' ~ ' + app.esc(g.checkOut || '근무중') + verdictShort(g.outVerdict);
      }).join(' / '));
    } else if (c && (c.checkIn || c.checkOut)) {
      lines.push('그날 출퇴근: ' + app.esc(c.checkIn || '-') + verdictShort(c.inVerdict) + ' ~ ' +
        app.esc(c.checkOut || '근무중') + verdictShort(c.outVerdict));
    } else if (a.workDate && a.workDate <= app.todayKst()) {
      lines.push('그날 출퇴근: <span class="ot-real-warn">기록 없음</span>');
    }
    var r = a.recognized;
    if (r && a.status === '승인') {
      lines.push('인정 시간: <b>' + app.esc(app.fmtDuration(r.minutes)) + '</b>' +
        (r.missing ? ' <span class="ot-real-warn">(기록 누락 · 확인 필요)</span>' : ' (' + app.esc(r.basis) + ')'));
    }
    [s.start, s.end].forEach(function (x) { if (x && x.memo) lines.push('· ' + app.esc(x.memo)); });
    if (c && c.memo) lines.push('· 출퇴근 메모: ' + app.esc(c.memo));
    if (!lines.length) return '';
    return '<div class="ot-real">' + lines.join('<br>') + '</div>';
  }

  /* ---------- 연장 시작·종료 기록 (본인, 사전 승인 건) ---------- */
  function yesterdayKst() {
    var t = app.todayKst().split('-');
    var d = new Date(Date.UTC(Number(t[0]), Number(t[1]) - 1, Number(t[2])) - 86400000);
    return d.getUTCFullYear() + '-' + ('0' + (d.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + d.getUTCDate()).slice(-2);
  }
  function stampable(a) {
    if (a.status !== '승인' || a.superseded || !user() || a.userId !== user().id) return false;
    if (a.workDate !== app.todayKst() && a.workDate !== yesterdayKst()) return false;
    var s = a.stamps || {};
    return !(s.start && s.end);
  }
  function noConsent() {
    var c = app.getConsentStatus ? app.getConsentStatus() : null;
    return !!(c && c.agreed === false);
  }
  function stampButtonsHtml(a) {
    var s = a.stamps || {};
    var phase = s.start ? '종료' : '시작';
    var openExt = st.openPanel && st.openPanel.type === 'stampExt' && st.openPanel.id === a.id;
    if (openExt) {
      return '<div class="panel"><p class="panel-note">촬영·출장 같은 외부 근무는 위치를 수집하지 않고 종류와 사유만 남깁니다. 관리자가 확인해 근무시간으로 인정합니다.</p>' +
        '<div class="field"><label for="otExtType">외부근무 유형</label><select class="input" id="otExtType">' +
        '<option value="촬영">촬영</option><option value="출장">출장</option><option value="기타">기타</option></select></div>' +
        '<div class="field"><label for="otExtReason">사유·비고 (필수 — 기타 선택 시 근무 내용을 기재하여 주십시오)</label>' +
        '<input type="text" class="input" id="otExtReason" maxlength="120" placeholder="예) ○○행사 야간 촬영" autocomplete="off"></div>' +
        '<div class="panel-actions">' +
        '<button type="button" class="btn primary" data-action="ot-stamp-ext" data-id="' + app.esc(a.id) + '" data-phase="' + phase + '">외부근무 연장근무 ' + phase + ' 등록</button>' +
        '<button type="button" class="btn" data-action="ot-close-panel">취소</button></div></div>';
    }
    var open = st.openPanel && st.openPanel.type === 'stamp' && st.openPanel.id === a.id;
    if (open) {
      var manual = noConsent();
      var note = manual
        ? '위치정보 수집·이용에 동의하지 않은 계정이라 위치는 수집하지 않습니다. 사유를 적고 수기로 남기면 관리자가 확인합니다.'
        : '위치를 가져오지 못했습니다. 사유를 적고 위치 없이 기록할 수 있습니다.';
      return '<div class="panel"><p class="panel-note">' + note + '</p>' +
        '<div class="field"><label for="otStampReason">사유 (필수)</label>' +
        '<input type="text" class="input" id="otStampReason" maxlength="120" autocomplete="off"></div>' +
        '<div class="panel-actions">' +
        '<button type="button" class="btn primary" data-action="ot-stamp-manual" data-id="' + app.esc(a.id) + '" data-phase="' + phase + '">' + (manual ? '수기로 ' : '위치 없이 ') + '연장근무 ' + phase + ' 등록</button>' +
        '<button type="button" class="btn" data-action="ot-close-panel">취소</button></div></div>';
    }
    return '<div class="item-actions"><button type="button" class="btn primary" data-action="ot-stamp" data-id="' + app.esc(a.id) +
      '" data-phase="' + phase + '">연장 ' + phase + ' 기록</button>' +
      '<button type="button" class="btn" data-action="ot-open-stamp-ext" data-id="' + app.esc(a.id) + '">외부근무 등록</button></div>' +
      '<p class="hint-inline">누르는 순간의 위치로 사무실 반경 안인지 확인합니다. 시작·종료 두 번만 기록합니다.</p>';
  }

  function getPos() {
    return new Promise(function (resolve, reject) {
      if (!navigator.geolocation) { reject(new Error('이 브라우저에서는 위치 기능을 쓸 수 없습니다.')); return; }
      navigator.geolocation.getCurrentPosition(function (p) {
        resolve({ lat: p.coords.latitude, lng: p.coords.longitude, accuracy: p.coords.accuracy });
      }, function (e) { reject(new Error(e && e.code === 1 ? '위치 권한이 거부되었습니다.' : '위치를 가져오지 못했습니다.')); },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
    });
  }

  function doStamp(id, phase, btn) {
    if (noConsent()) { st.openPanel = { type: 'stamp', id: id }; renderMine(); return; }
    app.setBusy(btn, true, '위치 확인 중…');
    getPos().then(function (pos) {
      return app.call('attendance.otStamp', { appId: id, phase: phase, lat: pos.lat, lng: pos.lng, accuracy: pos.accuracy });
    }).then(function (res) {
      app.toast(res.message || '등록되었습니다.');
      st.openPanel = null;
      return loadMine();
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err && err.code === 'AUTH') return;
      app.toast(err.message || '기록하지 못했습니다.', true);
      if (!err.code || err.code === 'CONSENT') { st.openPanel = { type: 'stamp', id: id }; renderMine(); }
    });
  }

  function doStampExternal(id, phase, btn) {
    var type = $('otExtType') ? $('otExtType').value : '';
    var reason = ($('otExtReason') && $('otExtReason').value || '').trim();
    if (!reason) { app.toast('사유를 입력하여 주십시오.', true); return; }
    app.setBusy(btn, true, '기록 중…');
    app.call('attendance.otStamp', { appId: id, phase: phase, noLocation: true, external: true, externalType: type, reason: reason }).then(function (res) {
      app.toast(res.message || '등록되었습니다.');
      st.openPanel = null;
      return loadMine();
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function doStampManual(id, phase, btn) {
    var reason = ($('otStampReason') && $('otStampReason').value || '').trim();
    if (!reason) { app.toast('사유를 입력하여 주십시오.', true); return; }
    app.setBusy(btn, true, '기록 중…');
    app.call('attendance.otStamp', { appId: id, phase: phase, noLocation: true, reason: reason }).then(function (res) {
      app.toast(res.message || '등록되었습니다.');
      st.openPanel = null;
      return loadMine();
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  /* ---------- 이벤트 ---------- */
  function findAction(node) {
    var el = node;
    while (el && el !== root) {
      if (el.getAttribute && el.getAttribute('data-action')) return el;
      el = el.parentNode;
    }
    return null;
  }

  root.addEventListener('click', function (ev) {
    var el = findAction(ev.target);
    if (!el) return;
    var action = el.getAttribute('data-action');
    var id = el.getAttribute('data-id');
    if (action === 'ot-stamp') { doStamp(id, el.getAttribute('data-phase'), el); return; }
    if (action === 'ot-stamp-manual') { doStampManual(id, el.getAttribute('data-phase'), el); return; }
    if (action === 'ot-stamp-ext') { doStampExternal(id, el.getAttribute('data-phase'), el); return; }
    if (action === 'ot-open-stamp-ext') { st.openPanel = { type: 'stampExt', id: id }; renderMine(); return; }

    if (action === 'ot-subtab') {
      st.subtab = el.getAttribute('data-subtab');
      st.openPanel = null;
      renderSubtabs();
      if (st.subtab === 'apply') showApply();
      else if (st.subtab === 'mine') loadMine();
      else if (st.subtab === 'pending') { setViewLoading(); loadDashboard(); }
      else if (st.subtab === 'history') loadHistoryTab();
    } else if (action === 'ot-mode') {
      st.applyMode = el.getAttribute('data-mode');
      updateApplyUI();
    } else if (action === 'ot-kind') {
      st.applyKind = el.getAttribute('data-kind');
      updateApplyUI();
    } else if (action === 'ot-submit') {
      submitApply(el);
    } else if (action === 'ot-refresh') {
      if (isAdmin()) {
        if (st.subtab === 'history') loadDashboard().then(loadHistoryTab);
        else loadDashboard();
      } else if (st.subtab === 'mine') {
        loadMine();
      }
    } else if (action === 'ot-open-edit' || action === 'ot-open-approve' || action === 'ot-open-reject' || action === 'ot-open-correct') {
      var typeMap = { 'ot-open-edit': 'edit', 'ot-open-approve': 'approve', 'ot-open-reject': 'reject', 'ot-open-correct': 'correct' };
      st.openPanel = { type: typeMap[action], id: id };
      if (st.subtab === 'mine') renderMine();
      else if (st.subtab === 'pending') renderPending();
      else if (st.subtab === 'history') renderHistory();
    } else if (action === 'ot-close-panel') {
      st.openPanel = null;
      if (st.subtab === 'mine') renderMine();
      else if (st.subtab === 'pending') renderPending();
      else if (st.subtab === 'history') renderHistory();
    } else if (action === 'ot-save-edit') {
      saveEdit(id, el);
    } else if (action === 'ot-confirm-approve') {
      confirmApprove(id, el);
    } else if (action === 'ot-confirm-reject') {
      confirmReject(id, el);
    } else if (action === 'ot-confirm-correct') {
      confirmCorrect(id, el);
    } else if (action === 'ot-export') {
      exportCsv(el.getAttribute('data-month'), el);
    }
  });

  root.addEventListener('change', function (ev) {
    var t = ev.target;
    if (!t) return;
    if (t.id === 'otHistMonth') {
      st.historyMonth = t.value;
      st.openPanel = null;
      loadHistoryTab();
    } else if (t.id === 'otHistStatus') {
      st.historyStatus = t.value;
      st.openPanel = null;
      loadHistoryTab();
    } else if (t.id === 'otStart' || t.id === 'otEnd') {
      updateOvernightHint();
    }
  });

  root.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter' && ev.target && ev.target.id === 'otReason') {
      ev.preventDefault();
      submitApply($('otSubmitBtn'));
    }
  });

  app.registerView('overtime', { onShow: onShow });
})();

;

(function () {
  'use strict';
  var app = window.ModamApp;
  function $(id) { return document.getElementById(id); }
  var root = $('screen-project');

  var STAGES = ['촬영중', '편집중', '수정중', '납품완료'];
  var STATUSES = ['진행중', '완료', '보류'];

  var st = {
    lastUser: '',
    projects: [],
    counts: {},
    employees: [],
    filters: { status: 'ALL', stage: 'ALL', assignee: 'ALL' },
    form: null,          // { id, name, assigneeId, stage, dueDate, driveLink, status }
    openComments: {},    // 프로젝트ID -> true
    pendingDelete: '',   // 'cmt:ID'
    busy: false
  };

  function user() { return app.getUser(); }
  function isAdmin() { return !!user() && user().role === '관리자'; }

  function cfg() {
    var c = app.getConfig().project || {};
    return { stages: c.stages || STAGES, statuses: c.statuses || STATUSES };
  }

  /* ---------- 화면 열기·불러오기 ---------- */
  function onShow() {
    var u = user();
    if (!u) return;
    if (st.lastUser !== u.id) {
      st.lastUser = u.id;
      st.filters = { status: 'ALL', stage: 'ALL', assignee: 'ALL' };
      st.openComments = {};
    }
    st.form = null;
    st.pendingDelete = '';
    load(false);
  }

  function load(silent) {
    if (!silent) $('pjList').innerHTML = '<div class="skel" aria-label="불러오는 중"><i></i><i></i><i></i></div>';
    var action = isAdmin() ? 'project.all' : 'project.myList';
    var payload = isAdmin() ? {
      status: st.filters.status || 'ALL',
      stage: st.filters.stage || 'ALL',
      assignee: st.filters.assignee || 'ALL'
    } : {};
    return app.call(action, payload).then(function (res) {
      st.projects = res.items || [];
      st.counts = res.counts || {};
      st.employees = res.employees || [];
      render();
    }).catch(function (err) {
      if (err.code !== 'AUTH') {
        app.toast(err.message, true);
        $('pjList').innerHTML = '<div class="empty">프로젝트를 불러오지 못했습니다.<br>' + app.esc(err.message || '') + '</div>';
      }
    });
  }

  /* ---------- 그리기 ---------- */
  function statusBadge(s) {
    if (s === '완료') return '<span class="badge ok">완료</span>';
    if (s === '진행중') return '<span class="badge pending">진행중</span>';
    return '<span class="badge tag">' + app.esc(s || '보류') + '</span>';
  }

  function ddayInfo(dueDate, status) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate || '')) return null;
    var today = app.todayKst();
    if (dueDate < today) {
      return status === '완료' ? null : { late: true, text: '마감 지남 ' + dueDate };
    }
    if (dueDate === today) return { late: false, text: 'D-day' };
    var p = dueDate.split('-'), q = today.split('-');
    var diff = Math.round((Date.UTC(Number(p[0]), Number(p[1]) - 1, Number(p[2])) -
      Date.UTC(Number(q[0]), Number(q[1]) - 1, Number(q[2]))) / 86400000);
    return { late: false, text: 'D-' + diff };
  }

  function render() {
    renderFilters();
    renderToolbar();
    renderForm();
    renderList();
  }

  function optionHtml(list, selected) {
    return list.map(function (o) {
      return '<option value="' + app.esc(o.value) + '"' + (o.value === selected ? ' selected' : '') + '>' + app.esc(o.label) + '</option>';
    }).join('');
  }

  function renderFilters() {
    var box = $('pjFilters');
    if (!isAdmin()) { box.classList.add('hidden'); return; }
    box.classList.remove('hidden');
    $('pjFilterStatus').innerHTML = optionHtml(
      [{ value: 'ALL', label: '전체 상태' }].concat(cfg().statuses.map(function (s) { return { value: s, label: s }; })),
      st.filters.status
    );
    $('pjFilterStage').innerHTML = optionHtml(
      [{ value: 'ALL', label: '전체 단계' }].concat(cfg().stages.map(function (s) { return { value: s, label: s }; })),
      st.filters.stage
    );
    var empOpts = [{ value: 'ALL', label: '전체 담당자' }].concat(st.employees.map(function (e) {
      return { value: e.id, label: e.name + ' (' + e.id + ')' + (e.active ? '' : ' · 중지') };
    }));
    $('pjFilterAssignee').innerHTML = optionHtml(empOpts, st.filters.assignee);
  }

  function renderToolbar() {
    if (!isAdmin() || st.form) { $('pjToolbar').innerHTML = ''; return; }
    var c = st.counts || {};
    var summary = '전체 ' + (c.total || 0) + ' · 진행중 ' + (c['진행중'] || 0) + ' · 보류 ' + (c['보류'] || 0) + ' · 완료 ' + (c['완료'] || 0);
    $('pjToolbar').innerHTML = '<div class="stats-note" style="margin: 0 2px 8px; justify-content: space-between;">' +
      '<span>' + app.esc(summary) + '</span>' +
      '<button type="button" class="link-btn inline-refresh" data-action="pj-refresh">새로고침</button></div>' +
      '<button type="button" class="btn primary block" id="pjNewBtn" data-action="pj-new">새 프로젝트 등록</button>';
  }

  function renderForm() {
    var f = st.form;
    if (!f) { $('pjFormBox').innerHTML = ''; return; }
    var editing = !!f.id;
    var empOpts = [{ value: '', label: '담당자 선택' }].concat(st.employees.filter(function (e) { return e.active; }).map(function (e) {
      return { value: e.id, label: e.name + ' (' + e.id + ')' };
    }));
    var h = '<div class="card form-card" id="pjFormCard">' +
      '<h2 class="sec-title">' + (editing ? '프로젝트 수정' : '새 프로젝트 등록') + '</h2>' +
      '<div class="field"><label for="pjName">프로젝트명</label>' +
        '<input type="text" class="input" id="pjName" maxlength="100" value="' + app.esc(f.name || '') + '" placeholder="예) 모담 홍보 영상 2편" autocomplete="off"></div>' +
      '<div class="field"><label for="pjAssignee">담당자</label>' +
        '<select class="input" id="pjAssignee">' + optionHtml(empOpts, f.assigneeId || '') + '</select></div>' +
      '<div class="row2">' +
        '<div class="field"><label for="pjStage">단계</label><select class="input" id="pjStage">' +
          optionHtml(cfg().stages.map(function (s) { return { value: s, label: s }; }), f.stage || '촬영중') + '</select></div>' +
        '<div class="field"><label for="pjStatus">상태</label><select class="input" id="pjStatus">' +
          optionHtml(cfg().statuses.map(function (s) { return { value: s, label: s }; }), f.status || '진행중') + '</select></div>' +
      '</div>' +
      '<div class="field"><label for="pjDue">마감일 (선택)</label>' +
        '<input type="date" class="input" id="pjDue" value="' + app.esc(f.dueDate || '') + '"></div>' +
      '<div class="field"><label for="pjLink">드라이브 링크 (선택)</label>' +
        '<input type="url" class="input" id="pjLink" maxlength="500" value="' + app.esc(f.driveLink || '') + '" placeholder="https://drive.google.com/..." autocomplete="off"></div>' +
      '<div class="pj-form-actions">' +
        '<button type="button" class="btn primary" id="pjSaveBtn" data-action="pj-save">' + (editing ? '수정 저장' : '등록') + '</button>' +
        '<button type="button" class="btn" data-action="pj-form-cancel">취소</button>' +
      '</div></div>';
    $('pjFormBox').innerHTML = h;
  }

  function renderList() {
    if (!st.projects.length) {
      $('pjList').innerHTML = '<div class="empty">' +
        (isAdmin() ? '조건에 맞는 프로젝트가 없습니다. [새 프로젝트 등록]으로 추가하여 주십시오.' :
          '담당자로 지정된 프로젝트가 없습니다.<br>새 프로젝트는 관리자가 등록합니다.') + '</div>';
      return;
    }
    var html = '<div class="list-grid">';
    st.projects.forEach(function (p) { html += projectCardHtml(p); });
    html += '</div>';
    $('pjList').innerHTML = html;
  }

  function projectCardHtml(p) {
    var dd = ddayInfo(p.dueDate, p.status);
    var badges = '<span class="badge pj-stage">' + app.esc(p.stage || '-') + '</span>' + statusBadge(p.status);
    if (dd) badges += '<span class="badge ' + (dd.late ? 'pj-late' : 'pj-due') + '">' + app.esc(dd.text) + '</span>';
    if (p.sourceIsClaude) badges += '<span class="badge pj-claude">클로드정리</span>';

    var meta = [];
    meta.push('담당자 <b>' + app.esc(p.assigneeName || p.assigneeId || '-') + '</b>' +
      (isAdmin() && p.assigneeId ? ' <span style="font-size:12px;">(' + app.esc(p.assigneeId) + ')</span>' : ''));
    meta.push('마감일 ' + app.esc(p.dueDate ? app.koDate(p.dueDate) : '미정'));
    if (p.updatedAt) meta.push('수정 ' + app.esc(p.updatedAt));

    var h = '<article class="item" data-id="' + app.esc(p.id) + '">';
    h += '<div class="item-head"><div class="item-title">' + app.esc(p.name) + '</div><div class="badges">' + badges + '</div></div>';
    h += '<div class="pj-meta">' + meta.join(' · ') + '</div>';

    if (isAdmin()) {
      var stageOpts = cfg().stages.map(function (s) {
        return '<option value="' + app.esc(s) + '"' + (s === p.stage ? ' selected' : '') + '>' + app.esc(s) + '</option>';
      }).join('');
      h += '<div class="pj-stage-row"><label for="pjStage-' + app.esc(p.id) + '">단계 변경</label>' +
        '<select class="input" id="pjStage-' + app.esc(p.id) + '" data-action="pj-stage-change" aria-label="단계 변경">' + stageOpts + '</select></div>';
    }

    if (p.driveLink) {
      h += '<div class="pj-link-row"><a class="btn small" href="' + app.esc(p.driveLink) + '" target="_blank" rel="noopener">드라이브 열기</a>';
    } else {
      h += '<div class="pj-link-row">';
    }
    if (isAdmin()) {
      h += '<button type="button" class="btn small" data-action="pj-edit" data-id="' + app.esc(p.id) + '">수정</button>';
    }
    h += '</div>';

    var open = !!st.openComments[p.id];
    h += '<div class="pj-comment-head"><button type="button" class="link-btn" data-action="pj-toggle-comments" data-id="' + app.esc(p.id) + '">' +
      (isAdmin() ? '피드백·댓글 ' : '댓글 ') + (p.commentCount || 0) + (open ? ' ▲' : ' ▼') + '</button></div>';
    if (open) h += commentsHtml(p);
    h += '</article>';
    return h;
  }

  function commentsHtml(p) {
    var h = '<div class="pj-comments">';
    if (!p.comments || !p.comments.length) {
      h += '<p class="pj-no-comment">' + (isAdmin() ? '아직 코멘트가 없습니다. 담당자에게 피드백을 남겨 보세요.' : '아직 댓글이 없습니다. 진행 보고나 질문을 남겨 보세요.') + '</p>';
    }
    (p.comments || []).forEach(function (c) {
      var delHtml = '';
      if (c.canDelete) {
        if (st.pendingDelete === 'cmt:' + c.id) {
          delHtml = '<span class="pj-cmt-confirm">' +
            '<button type="button" class="btn small danger" data-action="pj-delete-confirm" data-id="' + app.esc(c.id) + '">삭제 확인</button>' +
            '<button type="button" class="btn small" data-action="pj-cancel">취소</button></span>';
        } else {
          delHtml = '<button type="button" class="btn small pj-cmt-del" data-action="pj-delete" data-id="' + app.esc(c.id) + '">삭제</button>';
        }
      }
      var roleTag = c.isAdminFeedback ? '<span class="pj-cmt-role">관리자 피드백</span>' : '<span class="pj-cmt-role">' + app.esc(c.role || '직원') + '</span>';
      h += '<div class="pj-cmt' + (c.isAdminFeedback ? ' pj-cmt-admin' : '') + '" data-id="' + app.esc(c.id) + '">' +
        '<div class="pj-cmt-top"><b>' + app.esc(c.name) + '</b>' + roleTag +
        '<span class="pj-cmt-time">' + app.esc(c.createdAt) + '</span>' + delHtml + '</div>' +
        '<div class="pj-cmt-text">' + app.esc(c.text).replace(/\n/g, '<br>') + '</div>' +
        '</div>';
    });
    h += '<div class="pj-cmt-form">' +
      '<textarea class="input pj-cmt-input" id="pjCmtInput-' + app.esc(p.id) + '" maxlength="500" rows="2" placeholder="' +
      (isAdmin() ? '관리자 피드백 코멘트 (카드에 강조 표시됩니다)' : '진행 보고·질문을 남겨 주십시오') + '"></textarea>' +
      '<button type="button" class="btn primary small" data-action="pj-comment-add" data-id="' + app.esc(p.id) + '">' +
      (isAdmin() ? '피드백 등록' : '댓글 등록') + '</button>' +
      '</div>';
    h += '</div>';
    return h;
  }

  /* ---------- 동작 ---------- */
  function findProject(id) {
    for (var i = 0; i < st.projects.length; i++) if (st.projects[i].id === id) return st.projects[i];
    return null;
  }

  function scrollTop() {
    try { if (window.scrollTo) window.scrollTo(0, 0); } catch (e) {}
  }

  function openNewForm() {
    st.pendingDelete = '';
    st.form = { id: '', name: '', assigneeId: '', stage: '촬영중', dueDate: '', driveLink: '', status: '진행중' };
    render();
    scrollTop();
  }

  function openEditForm(id) {
    var p = findProject(id);
    if (!p) return;
    st.pendingDelete = '';
    st.form = {
      id: p.id, name: p.name, assigneeId: p.assigneeId, stage: p.stage,
      dueDate: p.dueDate || '', driveLink: p.driveLink || '', status: p.status
    };
    render();
    scrollTop();
  }

  function saveForm(btn) {
    var f = st.form;
    if (!f || st.busy) return;
    var payload = {
      id: f.id || '',
      name: $('pjName') ? String($('pjName').value || '').trim() : '',
      assigneeId: $('pjAssignee') ? $('pjAssignee').value : '',
      stage: $('pjStage') ? $('pjStage').value : f.stage,
      status: $('pjStatus') ? $('pjStatus').value : f.status,
      dueDate: $('pjDue') ? String($('pjDue').value || '').trim() : '',
      driveLink: $('pjLink') ? String($('pjLink').value || '').trim() : ''
    };
    if (!payload.name) { app.toast('프로젝트명을 입력하여 주십시오.', true); if ($('pjName')) $('pjName').focus(); return; }
    if (!payload.assigneeId) { app.toast('담당자를 선택하여 주십시오.', true); return; }

    st.busy = true;
    app.setBusy(btn, true, '저장 중…');
    app.call('project.save', payload).then(function (res) {
      st.busy = false;
      st.form = null;
      app.toast(res.message || '저장했습니다.');
      return load(false);
    }).catch(function (err) {
      st.busy = false;
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function changeStage(id, stage) {
    if (!stage) return;
    app.call('project.setStage', { id: id, stage: stage }).then(function (res) {
      app.toast(res.message || '단계를 바꿨습니다.');
      return load(true);
    }).catch(function (err) {
      if (err.code !== 'AUTH') {
        app.toast(err.message, true);
        // 실패하면 화면을 원래 단계로 되돌린다
        var p = findProject(id);
        var sel = $('pjStage-' + id);
        if (p && sel) sel.value = p.stage;
      }
    });
  }

  function addComment(projectId, btn) {
    var input = $('pjCmtInput-' + projectId);
    var text = input ? String(input.value || '').trim() : '';
    if (!text) { app.toast('내용을 입력하여 주십시오.', true); if (input) input.focus(); return; }
    app.setBusy(btn, true, '등록 중…');
    app.call('project.comment.add', { projectId: projectId, text: text }).then(function (res) {
      st.openComments[projectId] = true;
      app.toast(res.message || '댓글을 남겼습니다.');
      return load(true);
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function confirmDeleteComment(id, btn) {
    app.setBusy(btn, true, '삭제 중…');
    app.call('project.comment.delete', { id: id }).then(function (res) {
      st.pendingDelete = '';
      app.toast(res.message || '댓글을 삭제했습니다.');
      return load(true);
    }).catch(function (err) {
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  /* ---------- 이벤트 ---------- */
  function findAction(node) {
    var el = node;
    while (el && el !== root) {
      if (el.getAttribute && el.getAttribute('data-action')) return el;
      el = el.parentNode;
    }
    return null;
  }

  root.addEventListener('click', function (ev) {
    var el = findAction(ev.target);
    if (!el) return;
    var action = el.getAttribute('data-action');
    var id = el.getAttribute('data-id');

    if (action === 'pj-new') {
      openNewForm();
    } else if (action === 'pj-edit') {
      openEditForm(id);
    } else if (action === 'pj-form-cancel') {
      st.form = null;
      render();
    } else if (action === 'pj-save') {
      saveForm(el);
    } else if (action === 'pj-refresh') {
      load(false);
    } else if (action === 'pj-toggle-comments') {
      st.openComments[id] = !st.openComments[id];
      st.pendingDelete = '';
      render();
    } else if (action === 'pj-comment-add') {
      addComment(id, el);
    } else if (action === 'pj-delete') {
      st.pendingDelete = 'cmt:' + id;
      render();
    } else if (action === 'pj-delete-confirm') {
      confirmDeleteComment(id, el);
    } else if (action === 'pj-cancel') {
      st.pendingDelete = '';
      render();
    }
  });

  root.addEventListener('change', function (ev) {
    var t = ev.target;
    if (!t) return;
    var tid = t.id || '';
    if (tid === 'pjFilterStatus') {
      st.filters.status = t.value;
      load(false);
    } else if (tid === 'pjFilterStage') {
      st.filters.stage = t.value;
      load(false);
    } else if (tid === 'pjFilterAssignee') {
      st.filters.assignee = t.value;
      load(false);
    } else if (tid.indexOf('pjStage-') === 0) {
      changeStage(tid.substring('pjStage-'.length), t.value);
    }
  });

  app.registerView('project', { onShow: onShow });
})();

;

(function () {
  'use strict';
  var app = window.ModamApp;
  function $(id) { return document.getElementById(id); }
  var root = $('screen-hr');

  var CONTRACT_TYPES = ['정규직', '계약직', '프리랜서'];

  var st = {
    items: [],
    contractTypes: CONTRACT_TYPES,
    form: null,   // { userId, name, job, hireDate, phone, emergency, contractType, payday, baseMemo, contractLink, consentLink, note }
    busy: false
  };

  function user() { return app.getUser(); }
  function isAdmin() { return !!user() && user().role === '관리자'; }

  function onShow() {
    if (!user()) return;
    if (!isAdmin()) {
      $('hrList').innerHTML = '<div class="empty">관리자만 볼 수 있는 화면입니다.</div>';
      return;
    }
    load(false);
  }

  function load(silent) {
    if (!silent) $('hrList').innerHTML = '<div class="skel" aria-label="불러오는 중"><i></i><i></i><i></i></div>';
    return app.call('hr.list', {}).then(function (res) {
      st.items = res.items || [];
      if (res.contractTypes && res.contractTypes.length) st.contractTypes = res.contractTypes;
      render();
    }).catch(function (err) {
      if (err.code !== 'AUTH') {
        app.toast(err.message, true);
        $('hrList').innerHTML = '<div class="empty">인사카드를 불러오지 못했습니다.<br>' + app.esc(err.message || '') + '</div>';
      }
    });
  }

  function fmtDuration(mins) {
    mins = Math.max(0, Math.round(Number(mins) || 0));
    var h = Math.floor(mins / 60), m = mins % 60;
    if (h === 0) return m + '분';
    return m === 0 ? h + '시간' : h + '시간 ' + m + '분';
  }

  function render() {
    renderForm();
    renderList();
  }

  function findItem(userId) {
    for (var i = 0; i < st.items.length; i++) if (st.items[i].userId === userId) return st.items[i];
    return null;
  }

  function optionHtml(list, selected) {
    return list.map(function (o) {
      return '<option value="' + app.esc(o.value) + '"' + (o.value === selected ? ' selected' : '') + '>' + app.esc(o.label) + '</option>';
    }).join('');
  }

  /* ---------- 수정/등록 폼 ---------- */
  function renderForm() {
    var f = st.form;
    if (!f) { $('hrFormBox').innerHTML = ''; return; }
    var editing = !!(findItem(f.userId) && findItem(f.userId).hasCard);
    var typeOpts = optionHtml(
      [{ value: '', label: '선택 안 함' }].concat(st.contractTypes.map(function (t) { return { value: t, label: t }; })),
      f.contractType || ''
    );
    var h = '<div class="card form-card" id="hrFormCard">' +
      '<div class="hr-form-head"><h2 class="sec-title">' + (editing ? '인사카드 수정' : '인사카드 등록') + '</h2>' +
      '<span class="hr-who">' + app.esc(f.name) + ' (' + app.esc(f.userId) + ')</span></div>' +
      '<div class="row2">' +
        '<div class="field"><label for="hrJob">직무</label><input type="text" class="input" id="hrJob" maxlength="50" value="' + app.esc(f.job || '') + '" placeholder="예) 촬영감독·편집" autocomplete="off"></div>' +
        '<div class="field"><label for="hrHireDate">입사일</label><input type="date" class="input" id="hrHireDate" value="' + app.esc(f.hireDate || '') + '"></div>' +
      '</div>' +
      '<div class="row2">' +
        '<div class="field"><label for="hrContractType">계약형태</label><select class="input" id="hrContractType">' + typeOpts + '</select></div>' +
        '<div class="field"><label for="hrPayday">급여일</label><input type="text" class="input" id="hrPayday" maxlength="30" value="' + app.esc(f.payday || '') + '" placeholder="예) 매월 25일" autocomplete="off"></div>' +
      '</div>' +
      '<div class="row2">' +
        '<div class="field"><label for="hrPhone">연락처</label><input type="tel" class="input" id="hrPhone" maxlength="30" value="' + app.esc(f.phone || '') + '" placeholder="010-0000-0000" autocomplete="off"></div>' +
        '<div class="field"><label for="hrEmergency">비상연락처</label><input type="tel" class="input" id="hrEmergency" maxlength="30" value="' + app.esc(f.emergency || '') + '" placeholder="가족 연락처" autocomplete="off"></div>' +
      '</div>' +
      '<div class="field"><label for="hrContractLink">근로계약서 링크 (드라이브, 선택)</label><input type="url" class="input" id="hrContractLink" maxlength="500" value="' + app.esc(f.contractLink || '') + '" placeholder="https://drive.google.com/..." autocomplete="off"></div>' +
      '<div class="field"><label for="hrConsentLink">위치동의서 링크 (드라이브, 선택)</label><input type="url" class="input" id="hrConsentLink" maxlength="500" value="' + app.esc(f.consentLink || '') + '" placeholder="https://drive.google.com/..." autocomplete="off"></div>' +
      '<div class="field"><label for="hrBaseMemo">기본급 참고메모</label><textarea class="input" id="hrBaseMemo" maxlength="200" placeholder="참고용 메모 (급여 계산은 별도)">' + app.esc(f.baseMemo || '') + '</textarea></div>' +
      '<div class="field"><label for="hrNote">비고</label><textarea class="input" id="hrNote" maxlength="500" placeholder="메모">' + app.esc(f.note || '') + '</textarea></div>' +
      '<div class="hr-form-actions">' +
        '<button type="button" class="btn primary" id="hrSaveBtn" data-action="hr-save">저장</button>' +
        '<button type="button" class="btn" data-action="hr-cancel">닫기</button>' +
      '</div></div>';
    $('hrFormBox').innerHTML = h;
  }

  /* ---------- 목록 ---------- */
  function renderList() {
    if (!st.items.length) {
      $('hrList').innerHTML = '<div class="empty">직원 계정이 없습니다. [계정 관리]에서 직원을 먼저 생성하여 주십시오.</div>';
      return;
    }
    var html = '<div class="list-grid">';
    st.items.forEach(function (it) { html += employeeCardHtml(it); });
    html += '</div>';
    $('hrList').innerHTML = html;
  }

  function safeHref(link) {
    return /^https?:\/\//i.test(link || '') ? link : '';
  }

  function employeeCardHtml(it) {
    var c = it.card || {};
    var badges = '';
    if (it.role === '관리자') badges += '<span class="badge pending">관리자</span>';
    if (!it.active) badges += '<span class="badge tag">사용중지</span>';
    if (c.contractType) badges += '<span class="badge ok">' + app.esc(c.contractType) + '</span>';
    if (!it.hasCard) badges += '<span class="badge tag">카드 없음</span>';

    var title = app.esc(it.name) + ' <span style="font-weight:500;font-size:13px;color:var(--muted);">' + app.esc(it.userId) + '</span>';

    var tenureText = it.tenure
      ? ('근속 <b>' + app.esc(it.tenure.text) + '</b> (' + app.esc(c.hireDate) + ' 입사' +
         (it.tenure.totalDays ? ' · ' + it.tenure.totalDays + '일' : '') + ')')
      : '입사일 미입력';

    var lines = [];
    lines.push('<div>직무 <b>' + app.esc(c.job || '-') + '</b></div>');
    lines.push('<div>' + tenureText + '</div>');
    lines.push('<div>누적 출근 <b>' + (it.attendanceDays || 0) + '일</b>' +
      (it.lastAttendanceDate ? ' (최근 ' + app.esc(it.lastAttendanceDate) + ')' : '') +
      ' · 승인 연장 <b>' + app.esc(fmtDuration(it.overtimeApprovedMinutes)) + '</b> (' + (it.overtimeApprovedCount || 0) + '건)</div>');
    if (it.hasCard) {
      var contact = [];
      if (c.phone) contact.push('연락처 ' + app.esc(c.phone));
      if (c.emergency) contact.push('비상 ' + app.esc(c.emergency));
      if (c.payday) contact.push('급여일 ' + app.esc(c.payday));
      if (contact.length) lines.push('<div>' + contact.join(' · ') + '</div>');
      if (c.note) lines.push('<div>비고 ' + app.esc(c.note) + '</div>');
      if (c.updatedAt) lines.push('<div style="font-size:12px;">수정 ' + app.esc(c.updatedAt) + '</div>');
    }

    var links = '';
    var cl = safeHref(c.contractLink);
    var cl2 = safeHref(c.consentLink);
    if (cl) links += '<a class="btn small" href="' + app.esc(cl) + '" target="_blank" rel="noopener">근로계약서 열기</a>';
    if (cl2) links += '<a class="btn small" href="' + app.esc(cl2) + '" target="_blank" rel="noopener">위치동의서 열기</a>';

    return '<article class="item" data-id="' + app.esc(it.userId) + '">' +
      '<div class="hr-card-top"><div class="item-title">' + title + '</div><div class="badges">' + badges + '</div></div>' +
      '<div class="hr-summary">' + lines.join('') + '</div>' +
      (links ? '<div class="hr-links">' + links + '</div>' : '') +
      '<div class="item-actions">' +
        '<button type="button" class="btn small" data-action="hr-open" data-id="' + app.esc(it.userId) + '">' + (it.hasCard ? '열람·수정' : '인사카드 작성') + '</button>' +
      '</div>' +
      '</article>';
  }

  /* ---------- 동작 ---------- */
  function openForm(userId) {
    var it = findItem(userId);
    if (!it) return;
    var c = it.card || {};
    st.form = {
      userId: it.userId,
      name: it.name,
      job: c.job || '',
      hireDate: c.hireDate || '',
      phone: c.phone || '',
      emergency: c.emergency || '',
      contractType: c.contractType || '',
      payday: c.payday || '',
      baseMemo: c.baseMemo || '',
      contractLink: c.contractLink || '',
      consentLink: c.consentLink || '',
      note: c.note || ''
    };
    render();
    try { if (window.scrollTo) window.scrollTo(0, 0); } catch (e) {}
  }

  function saveForm(btn) {
    var f = st.form;
    if (!f || st.busy) return;
    var payload = {
      userId: f.userId,
      job: $('hrJob') ? String($('hrJob').value || '').trim() : '',
      hireDate: $('hrHireDate') ? String($('hrHireDate').value || '').trim() : '',
      contractType: $('hrContractType') ? $('hrContractType').value : '',
      payday: $('hrPayday') ? String($('hrPayday').value || '').trim() : '',
      phone: $('hrPhone') ? String($('hrPhone').value || '').trim() : '',
      emergency: $('hrEmergency') ? String($('hrEmergency').value || '').trim() : '',
      contractLink: $('hrContractLink') ? String($('hrContractLink').value || '').trim() : '',
      consentLink: $('hrConsentLink') ? String($('hrConsentLink').value || '').trim() : '',
      baseMemo: $('hrBaseMemo') ? String($('hrBaseMemo').value || '').trim() : '',
      note: $('hrNote') ? String($('hrNote').value || '').trim() : ''
    };
    st.busy = true;
    app.setBusy(btn, true, '저장 중…');
    app.call('hr.save', payload).then(function (res) {
      st.busy = false;
      st.form.job = payload.job;
      st.form.hireDate = payload.hireDate;
      st.form.phone = payload.phone;
      st.form.emergency = payload.emergency;
      st.form.contractType = payload.contractType;
      st.form.payday = payload.payday;
      st.form.baseMemo = payload.baseMemo;
      st.form.contractLink = payload.contractLink;
      st.form.consentLink = payload.consentLink;
      st.form.note = payload.note;
      app.toast(res.message || '인사카드를 저장했습니다.');
      return load(true);
    }).catch(function (err) {
      st.busy = false;
      app.setBusy(btn, false);
      if (err.code !== 'AUTH') app.toast(err.message, true);
    });
  }

  function findAction(node) {
    var el = node;
    while (el && el !== root) {
      if (el.getAttribute && el.getAttribute('data-action')) return el;
      el = el.parentNode;
    }
    return null;
  }

  root.addEventListener('click', function (ev) {
    var el = findAction(ev.target);
    if (!el) return;
    var action = el.getAttribute('data-action');
    var id = el.getAttribute('data-id');
    if (action === 'hr-open') {
      openForm(id);
    } else if (action === 'hr-cancel') {
      st.form = null;
      render();
    } else if (action === 'hr-save') {
      saveForm(el);
    }
  });

  app.registerView('hr', { onShow: onShow });
})();

;

(function () {
  'use strict';
  var app = window.ModamApp;
  function $(id) { return document.getElementById(id); }

  function isAdmin() { var u = app.getUser(); return !!u && u.role === '관리자'; }

  function badge(st) {
    if (st.state === 'agreed') return '<span class="badge ok">동의</span>';
    if (st.state === 'declined') return '<span class="badge reject">동의 안 함</span>';
    if (st.state === 'withdrawn') return '<span class="badge reject">철회</span>';
    if (st.state === 'outdated') return '<span class="badge pending">다시 물어야 함</span>';
    return '<span class="badge tag">미선택</span>';
  }

  function onShow() {
    if (!isAdmin()) {
      $('lcList').innerHTML = '<div class="empty">관리자만 볼 수 있는 화면입니다.</div>';
      return;
    }
    $('lcList').innerHTML = '<div class="skel" aria-label="불러오는 중"><i></i><i></i><i></i></div>';
    app.call('consent.adminList', {}).then(function (res) {
      $('lcMeta').textContent = '관리자 전용 화면입니다. 직원에게는 이 탭이 보이지 않습니다. 현재 동의문 ' + res.version +
        ' · 보관 기간: ' + res.retention;
      var items = res.items || [];
      if (!items.length) { $('lcList').innerHTML = '<div class="empty">계정이 없습니다.</div>'; return; }
      var h = '<div class="list-grid">';
      items.forEach(function (it) {
        h += '<div class="card"><div class="lc-top"><div><b>' + app.esc(it.name) + '</b> <span class="lc-meta">' +
          app.esc(it.userId) + ' · ' + app.esc(it.role) + (it.active ? '' : ' · 사용중지') + '</span></div>' + badge(it.status) + '</div>';
        if (it.history && it.history.length) {
          h += '<ul class="lc-hist">' + it.history.map(function (r) {
            return '<li>' + app.esc(r.at) + ' · ' + app.esc(r.decision) + ' · ' + app.esc(r.version) + '</li>';
          }).join('') + '</ul>';
        } else {
          h += '<ul class="lc-hist"><li>기록 없음</li></ul>';
        }
        h += '</div>';
      });
      h += '</div>';
      $('lcList').innerHTML = h;
    }).catch(function (err) {
      if (err.code !== 'AUTH') $('lcList').innerHTML = '<div class="empty">불러오지 못했습니다.<br>' + app.esc(err.message || '') + '</div>';
    });
  }

  app.registerView('consent', { onShow: onShow });
})();

;

(function () {
  'use strict';
  var app = window.ModamApp;
  function $(id) { return document.getElementById(id); }
  var st = { data: null, target: 'ALL', picked: {}, title: '', body: '', screen: '' };
  var SCREENS = [['', '앱 첫 화면(홈)'], ['notice', '공지·요약'], ['schedule', '스케줄표'], ['attendance', '출퇴근 관리'], ['overtime', '근무 승인'], ['leave', '연차'], ['project', '프로젝트']];

  function isAdmin() { var u = app.getUser(); return !!u && u.role === '관리자'; }

  function onShow() {
    if (!isAdmin()) { $('psView').innerHTML = '<div class="empty">관리자만 볼 수 있는 화면입니다.</div>'; return; }
    if (!st.data) $('psView').innerHTML = '<div class="skel" aria-label="불러오는 중"><i></i><i></i><i></i></div>';
    load();
  }
  function load() {
    return app.call('push.overview', {}).then(function (res) { st.data = res; render(); })
      .catch(function (err) { if (err.code !== 'AUTH') $('psView').innerHTML = '<div class="empty">' + app.esc(err.message) + '</div>'; });
  }
  function saveDraft() {
    if ($('psTitle')) st.title = $('psTitle').value;
    if ($('psBody')) st.body = $('psBody').value;
    if ($('psScreen')) st.screen = $('psScreen').value;
  }
  function mineLine() {
    var s = app.pushState ? app.pushState() : null;
    var txt, btn = '';
    if (!s) txt = '이 기기 알림 상태를 확인하는 중입니다.';
    else if (s.reason === 'direct') txt = '알림은 회사 앱 주소(app.modamstudio.co.kr)로 연 화면에서만 켤 수 있습니다.';
    else if (!s.supported) txt = (s.ios && !s.standalone) ? '이 기기는 홈 화면에 추가한 앱에서만 알림을 받을 수 있습니다.' : '이 브라우저는 알림을 지원하지 않습니다.';
    else if (s.permission === 'denied') txt = '이 기기 설정에서 알림이 꺼져 있습니다.';
    else if (s.subscribed) txt = '이 기기는 알림을 받고 있습니다. 시험 삼아 나에게 먼저 보내 보시면 좋습니다.';
    else { txt = '이 기기는 아직 알림을 받지 않습니다.'; btn = '<button type="button" class="btn small primary" data-action="ps-me-on">이 기기 알림 켜기</button>'; }
    return '<p class="ps-mine">' + app.esc(txt) + btn + '</p>';
  }
  function render() {
    var d = st.data; if (!d) return;
    var people = d.people || [];
    var withDev = people.filter(function (p) { return p.devices > 0; }).length;
    var h = '';
    if (!d.sendReady) {
      h += '<div class="ps-warn">지금은 받는 사람의 알림함(위쪽 종)에만 들어갑니다. 관리자 계정에서 Apps Script 권한 승인을 한 번 마치면 휴대폰 알림도 함께 나갑니다.</div>';
    }
    h += mineLine();
    h += '<div class="card form-card">' +
      '<h2 class="sec-title">알림 보내기</h2>' +
      '<div class="field"><label for="psTitle">제목</label><input type="text" class="input" id="psTitle" maxlength="60" placeholder="예) 내일 촬영 집합 시간 변경" value="' + app.esc(st.title) + '"></div>' +
      '<div class="field"><label for="psBody">내용</label><textarea class="input" id="psBody" rows="3" maxlength="300" placeholder="예) 청주시의회 촬영 집합이 오전 8시 30분으로 앞당겨졌습니다.">' + app.esc(st.body) + '</textarea></div>' +
      '<div class="field"><label for="psScreen">알림을 누르면 열 화면</label><select class="input" id="psScreen">' +
        SCREENS.map(function (x) { return '<option value="' + x[0] + '"' + (st.screen === x[0] ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select></div>' +
      '<label class="field-label" style="display:block;font-size:13px;font-weight:700;margin:4px 0 6px;">받는 사람</label>' +
      '<div class="ps-target"><button type="button" class="btn' + (st.target === 'ALL' ? ' on' : '') + '" data-action="ps-target" data-v="ALL">전체</button>' +
      '<button type="button" class="btn' + (st.target === 'PICK' ? ' on' : '') + '" data-action="ps-target" data-v="PICK">직접 선택</button></div>' +
      '<p class="ps-count">휴대폰 알림을 켠 사람 ' + withDev + '명 / 전체 ' + people.length + '명 · 켜지 않은 사람도 앱 안 알림함에는 들어갑니다.</p>';
    if (st.target === 'PICK') {
      h += '<div class="ps-people">' + people.map(function (p) {
        return '<label class="ps-person' + (p.devices ? '' : ' off') + '"><input type="checkbox" data-uid="' + app.esc(p.id) + '"' + (st.picked[p.id] ? ' checked' : '') + '>' +
          '<span class="ps-name">' + app.esc(p.name) + ' <span class="at-muted" style="font-weight:500;font-size:12px;">' + app.esc(p.role || '') + '</span></span>' +
          '<span class="ps-dev">' + (p.devices ? '기기 ' + p.devices + '대' : '알림 꺼짐') + '</span></label>';
      }).join('') + '</div>';
    }
    h += '<button type="button" class="btn primary block" id="psSendBtn" data-action="ps-send" style="margin-top:12px;">알림 보내기</button></div>';

    h += '<h3 class="sec-title" style="margin:18px 0 10px;">보낸 기록</h3>';
    var sent = d.sent || [];
    if (!sent.length) h += '<div class="empty">아직 보낸 알림이 없습니다.</div>';
    else {
      h += '<div class="list-grid ps-sent">' + sent.map(function (x) {
        return '<article class="item"><div class="item-head"><div class="item-title">' + app.esc(x.title) + '</div>' +
          '<div class="badges"><span class="badge tag">' + app.esc(x.target === '전체' ? '전체' : '선택') + '</span></div></div>' +
          '<div class="item-times">' + app.esc(x.body) + '</div>' +
          '<div class="at-muted" style="font-size:12px;margin-top:6px;">' + app.esc(x.sentAt) + ' · ' + app.esc(x.sender || '') +
          ' · 받는 사람 ' + app.esc(x.target) + ' · 기기 ' + (x.deviceCount || 0) + '대 중 ' + (x.okCount || 0) + '대 전송' + (x.failCount ? ', 실패 ' + x.failCount : '') + '</div></article>';
      }).join('') + '</div>';
    }
    $('psView').innerHTML = h;
  }
  function send(btn) {
    saveDraft();
    var title = st.title.trim(), body = st.body.trim();
    if (!title) { app.toast('알림 제목을 입력하여 주십시오.', true); return; }
    if (!body) { app.toast('알림 내용을 입력하여 주십시오.', true); return; }
    var payload = { title: title, body: body, screen: st.screen, target: st.target === 'ALL' ? 'ALL' : 'PICK' };
    if (st.target !== 'ALL') {
      payload.userIds = Object.keys(st.picked).filter(function (k) { return st.picked[k]; });
      if (!payload.userIds.length) { app.toast('받을 사람을 한 명 이상 선택하여 주십시오.', true); return; }
    }
    var who = st.target === 'ALL' ? '전체' : payload.userIds.length + '명';
    if (!window.confirm('「' + title + '」 알림을 ' + who + '에게 보낼까요?')) return;
    app.setBusy(btn, true, '보내는 중…');
    app.call('push.send', payload).then(function (res) {
      app.toast(res.message || '알림을 보냈습니다.');
      if (res.noDevice && res.noDevice.length) app.toast('알림을 켜지 않아 못 받은 사람: ' + res.noDevice.join(', '), true);
      st.title = ''; st.body = '';
      return load();
    }).catch(function (err) { app.setBusy(btn, false); if (err.code !== 'AUTH') app.toast(err.message, true); });
  }

  var root = $('screen-push');
  root.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-action]') : null;
    if (!el || !root.contains(el)) return;
    var a = el.getAttribute('data-action');
    if (a === 'ps-target') { saveDraft(); st.target = el.getAttribute('data-v'); render(); }
    else if (a === 'ps-send') send(el);
    else if (a === 'ps-me-on') { if (app.pushTurnOn) app.pushTurnOn(); }
  });
  root.addEventListener('change', function (ev) {
    var t = ev.target;
    if (t && t.getAttribute && t.getAttribute('data-uid')) st.picked[t.getAttribute('data-uid')] = t.checked;
  });

  app.registerView('push', { onShow: onShow });
})();

;

(function () {
  'use strict';
  var app = window.ModamApp;
  function $(id) { return document.getElementById(id); }
  function esc(s) { return app.esc(s); }
  var st = { ym: '', selected: '', month: null, loadingYm: '' };

  function cal() { return window.ModamCal; }
  function home() { return app.getHome(); }
  function todayYm() { return app.todayKst().substring(0, 7); }

  function daysUntil(ds) {
    var t = app.todayKst().split('-'), d = ds.split('-');
    return Math.round((Date.UTC(+d[0], d[1] - 1, +d[2]) - Date.UTC(+t[0], t[1] - 1, +t[2])) / 86400000);
  }
  function dday(ds) {
    var n = daysUntil(ds);
    if (n === 0) return 'D-DAY';
    return n > 0 ? 'D-' + n : 'D+' + (-n);
  }

  var ICON = {
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 004 0"/></svg>',
    leave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4"/></svg>',
    film: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M3 15h18M8 5v4M16 5v4M8 15v4M16 15v4"/></svg>'
  };

  function fmtDays(n) { n = Number(n) || 0; return (Math.round(n * 2) / 2).toString(); }
  function quickCards(h) {
    var out = '';
    var a = h.attendance;
    if (a && app.hasMenu('attendance')) {
      var v = '출근 전', sub = '출근 기록하기 ›', dark = true;
      if (a.status === '근무중') { v = '근무 중'; sub = (a.checkIn || '') + ' 출근' + (a.carryOver ? ' (' + a.workDate + ')' : ''); dark = false; }
      else if (a.status === '퇴근완료') { v = '퇴근 완료'; sub = (a.checkIn || '-') + ' ~ ' + (a.checkOut || '-') + (a.segments > 1 ? ' (' + a.segments + '구간)' : ''); dark = false; }
      out += '<button type="button" class="hm-q' + (dark ? ' dark' : '') + '" data-action="nav" data-screen="attendance"><span class="hm-q-label">' + ICON.clock + '오늘 출퇴근</span><span class="hm-q-value">' + esc(v) + '</span><span class="hm-q-sub">' + esc(sub) + '</span></button>';
    }
    var o = h.overtime;
    if (o && app.hasMenu('overtime')) {
      var isAdm = typeof o.adminPending === 'number';
      var n = isAdm ? o.adminPending : (Number(o.pending) || 0);
      out += '<button type="button" class="hm-q" data-action="nav" data-screen="overtime"><span class="hm-q-label">' + ICON.check + (isAdm ? '승인 대기' : '내 근무 신청') + '</span><span class="hm-q-value' + (n > 0 ? ' point' : '') + '">' + n + '건</span><span class="hm-q-sub">' + (isAdm ? (n > 0 ? '처리가 필요합니다 ›' : '대기 중인 신청 없음') : (n > 0 ? '승인 대기 중' : '연장·야간 신청 ›')) + '</span></button>';
    }
    var lv = h.leave;
    if (lv && app.hasMenu('leave')) {
      var lvAdm = typeof lv.adminPending === 'number' && lv.adminPending > 0;
      var lvSub = lvAdm ? ('연차 승인 대기 ' + lv.adminPending + '건 ›')
        : ('사용 ' + fmtDays(lv.used) + '일' + (lv.pending ? ' · 대기 ' + fmtDays(lv.pending) + '일' : '') + (lv.carryLeft ? ' · 이월 ' + fmtDays(lv.carryLeft) + '일' : ''));
      out += '<button type="button" class="hm-q" data-action="nav" data-screen="leave"><span class="hm-q-label">' + ICON.leave + '남은 연차</span><span class="hm-q-value' + (lvAdm ? ' point' : '') + '">' + fmtDays(lv.remain) + '일</span><span class="hm-q-sub">' + esc(lvSub) + '</span></button>';
    }
    var nc = h.notice;
    if (nc && app.hasMenu('notice')) {
      var top = nc.recent && nc.recent[0];
      out += '<button type="button" class="hm-q" data-action="nav" data-screen="notice"><span class="hm-q-label">' + ICON.bell + '공지·요약</span><span class="hm-q-value">' + (Number(nc.total) || 0) + '건</span><span class="hm-q-sub">' + esc(top ? top.title : '등록된 글 없음') + '</span></button>';
    }
    var pj = h.project;
    if (pj && app.hasMenu('project')) {
      var bs = pj.byStage || {};
      out += '<button type="button" class="hm-q" data-action="nav" data-screen="project"><span class="hm-q-label">' + ICON.film + (pj.scopeAll ? '진행 프로젝트' : '내 프로젝트') + '</span><span class="hm-q-value">' + (Number(pj.active) || 0) + '건</span><span class="hm-q-sub">촬영 ' + (bs['촬영중'] || 0) + ' · 편집 ' + (bs['편집중'] || 0) + ' · 수정 ' + (bs['수정중'] || 0) + '</span></button>';
    }
    return out ? '<div class="hm-quick">' + out + '</div>' : '';
  }

  function monthItems() { return (st.month && st.month.items) || []; }

  function calCard() {
    var C = cal();
    var html = '<div class="card"><div class="cal-head">' +
      '<button type="button" class="cal-nav" data-action="hm-prev" aria-label="이전 달">‹</button>' +
      '<span class="cal-title">' + esc(C.ymLabel(st.ym)) + '</span>' +
      '<button type="button" class="cal-nav" data-action="hm-next" aria-label="다음 달">›</button>' +
      (st.ym !== todayYm() ? '<button type="button" class="cal-today-btn" data-action="hm-today">오늘</button>' : '') +
      '<span class="spacer"></span>' +
      (app.hasMenu('schedule') ? '<button type="button" class="hm-more" data-action="nav" data-screen="schedule">스케줄표 ›</button>' : '') + '</div>';
    if (!st.month || st.month.ym !== st.ym) html += app.skeleton(3);
    else html += C.monthGrid(st.ym, monthItems(), { selected: st.selected, compact: true, actionPrefix: 'hm' }) + C.legend();
    return html + '</div>';
  }

  function dayCard() {
    var C = cal();
    var list = C.onDay(monthItems(), st.selected);
    var html = '<div class="card" id="hmDay"><div class="hm-card-head"><h3>' + esc(C.dateLabel(st.selected)) + (st.selected === app.todayKst() ? ' · 오늘' : '') + '</h3></div>';
    if (!list.length) html += '<div class="hm-empty">일정이 없습니다.</div>';
    else html += list.map(function (x) { return C.eventRow(x, false); }).join('');
    return html + '</div>';
  }

  function summaryCard() {
    var C = cal();
    var items = monthItems();
    var counts = {};
    items.forEach(function (x) { counts[x.kind] = (counts[x.kind] || 0) + 1; });
    var html = '<div class="card"><div class="hm-card-head"><h3>' + esc(C.ymLabel(st.ym)) + ' 요약</h3><span class="tab-count">' + items.length + '건</span></div>';
    var kinds = C.KINDS.filter(function (k) { return counts[k]; });
    if (kinds.length) html += '<div class="hm-kinds">' + kinds.map(function (k) { return '<span class="hm-kind"><i class="' + C.kindCls(k) + '"></i>' + esc(k) + ' <b>' + counts[k] + '</b></span>'; }).join('') + '</div>';
    var today = app.todayKst();
    var upcoming = items.filter(function (x) { return x.endDate >= today; }).slice(0, 5);
    html += '<div class="hm-card-head" style="margin-top:10px"><h3>다가오는 일정</h3></div>';
    if (!upcoming.length) html += '<div class="hm-empty">' + (items.length ? '이번 달 남은 일정이 없습니다.' : '이 달에 등록된 일정이 없습니다.') + '</div>';
    else html += upcoming.map(function (x) {
      var n = daysUntil(x.startDate);
      return '<button type="button" class="hm-list-row" data-action="hm-day" data-date="' + esc(x.startDate < today ? today : x.startDate) + '"><span class="ev-bar ' + C.kindCls(x.kind) + '" style="align-self:stretch"></span><span class="hm-list-main"><span class="hm-list-title" style="display:block">' + esc(x.title) + '</span><span class="hm-list-sub">' + esc(C.dateLabel(x.startDate) + ' · ' + C.whenText(x)) + '</span></span><span class="hm-list-right' + (n <= 3 ? ' soon' : '') + '">' + (n <= 0 ? '진행 중' : 'D-' + n) + '</span></button>';
    }).join('');
    return html + '</div>';
  }

  function bottomCards(h) {
    var html = '';
    var nc = h.notice;
    if (nc && app.hasMenu('notice')) {
      html += '<div class="card"><div class="hm-card-head"><h3>최근 공지·요약</h3><button type="button" class="hm-more" data-action="nav" data-screen="notice">전체 ›</button></div>';
      if (!nc.recent || !nc.recent.length) html += '<div class="hm-empty">등록된 글이 없습니다.</div>';
      else html += nc.recent.map(function (p) {
        return '<button type="button" class="hm-list-row" data-action="nav" data-screen="notice"><span class="hm-list-main"><span class="hm-list-title" style="display:block"><span class="hm-tag">' + esc(p.kindLabel || p.kind) + '</span>' + esc(p.title) + '</span><span class="hm-list-sub">' + esc(p.period || '') + (p.pinned ? ' · 상단고정' : '') + '</span></span></button>';
      }).join('');
      html += '</div>';
    }
    var pj = h.project;
    if (pj && app.hasMenu('project')) {
      html += '<div class="card"><div class="hm-card-head"><h3>마감 가까운 프로젝트</h3><button type="button" class="hm-more" data-action="nav" data-screen="project">전체 ›</button></div>';
      if (!pj.due || !pj.due.length) html += '<div class="hm-empty">마감일이 정해진 진행 프로젝트가 없습니다.</div>';
      else html += pj.due.map(function (p) {
        var n = daysUntil(p.dueDate);
        return '<button type="button" class="hm-list-row" data-action="nav" data-screen="project"><span class="hm-list-main"><span class="hm-list-title" style="display:block">' + esc(p.name) + '</span><span class="hm-list-sub">' + esc(p.stage + (p.assigneeName ? ' · ' + p.assigneeName : '') + ' · 마감 ' + p.dueDate) + '</span></span><span class="hm-list-right' + (n <= 3 ? ' soon' : '') + '">' + dday(p.dueDate) + '</span></button>';
      }).join('');
      html += '</div>';
    }
    return html ? '<div class="hm-bottom">' + html + '</div>' : '';
  }

  function render() {
    var h = home();
    var u = app.getUser();
    if (!h || !u || !window.ModamCal) { $('hmBody').innerHTML = app.skeleton(4); return; }
    var hour = Number(new Date().toLocaleString('en-US', { timeZone: 'Asia/Seoul', hour: 'numeric', hour12: false })) || 9;
    var greet = hour < 12 ? '좋은 아침입니다' : (hour < 18 ? '안녕하세요' : '오늘도 수고하셨습니다');
    var html = '<div class="hm-hello"><h2>' + esc(u.name) + ' 님,<br><em>' + greet + '</em></h2><span class="hm-date">' + esc(app.koDate(app.todayKst())) + '</span></div>';
    html += quickCards(h);
    html += '<div class="hm-main"><div>' + calCard() + '</div><div class="hm-side">' + dayCard() + summaryCard() + '</div></div>';
    html += bottomCards(h);
    $('hmBody').innerHTML = html;
  }

  function loadMonth(ym) {
    st.loadingYm = ym;
    return app.call('schedule.month', { ym: ym }).then(function (res) {
      if (st.ym !== ym) return;
      st.month = res; render();
    }).catch(function (err) { if (err.code !== 'AUTH') app.toast(err.message, true); });
  }

  function syncFromHome() {
    var h = home();
    if (h && h.schedule && (!st.ym || st.ym === h.schedule.ym)) { st.ym = h.schedule.ym; st.month = h.schedule; }
  }

  function onShow() {
    if (!st.ym) st.ym = todayYm();
    if (!st.selected) st.selected = app.todayKst();
    syncFromHome();
    render();
    if (!st.month || st.month.ym !== st.ym) loadMonth(st.ym);
    // 홈 데이터가 오래됐으면(1분) 뒤에서 새로 받아 다시 그린다
    app.refreshHomeIfStale(60000).then(function (changed) {
      if (changed && app.activeKey() === 'home') { syncFromHome(); render(); }
    });
  }

  var root = $('screen-home');
  root.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-action]') : null;
    if (!el || !root.contains(el)) return;
    var a = el.getAttribute('data-action');
    var C = cal();
    if (a === 'hm-prev' || a === 'hm-next') {
      st.ym = C.shiftYm(st.ym, a === 'hm-prev' ? -1 : 1);
      st.selected = st.ym === todayYm() ? app.todayKst() : st.ym + '-01';
      render(); loadMonth(st.ym);
    } else if (a === 'hm-today') {
      st.ym = todayYm(); st.selected = app.todayKst(); syncFromHome(); render();
      if (!st.month || st.month.ym !== st.ym) loadMonth(st.ym);
    } else if (a === 'hm-day') {
      var ds = el.getAttribute('data-date');
      if (ds.substring(0, 7) !== st.ym) { st.ym = ds.substring(0, 7); st.selected = ds; render(); loadMonth(st.ym); return; }
      st.selected = ds;
      var cells = root.querySelectorAll('.cal-cell');
      for (var i = 0; i < cells.length; i++) cells[i].classList.toggle('sel', cells[i].getAttribute('data-date') === ds);
      var box = $('hmDay');
      if (box) { box.outerHTML = dayCard(); }
      if (window.innerWidth < 1100) { try { $('hmDay').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {} }
    }
  });

  app.registerView('home', { onShow: onShow, title: '홈' });
})();

;
/* 회사 주소에서 직접 연 화면용 알림 모듈 — 서비스워커 등록·알림 허용·구독. 앱 본체와는 같은 창 안에서 메시지로 주고받는다. */
(function () {
  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  var supported = ('serviceWorker' in navigator) && ('PushManager' in window) && ('Notification' in window);
  var swReady = supported ? navigator.serviceWorker.register(window.MODAM_SW, { scope: '/' }).then(function () { return navigator.serviceWorker.ready; }) : Promise.reject(new Error('unsupported'));
  if (supported) swReady.catch(function () {});
  var pendingKey = '';
  function deviceName() {
    var d = /iPad/.test(ua) || (ios && !/iPhone/.test(ua)) ? 'iPad' : /iPhone/.test(ua) ? 'iPhone' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows PC' : /Mac/.test(ua) ? 'Mac' : '기기';
    var b = /SamsungBrowser/.test(ua) ? 'Samsung' : /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : '';
    return d + (b ? ' ' + b : '') + (standalone ? ' 앱' : '');
  }
  function send(msg) { window.postMessage(msg, location.origin); }
  function state() {
    var base = { type: 'modam-push-state', supported: supported, ios: ios, standalone: standalone, device: deviceName(),
      permission: supported ? Notification.permission : 'unsupported', subscribed: false, endpoint: '' };
    if (!supported) return Promise.resolve(base);
    return swReady.then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (sub) {
      base.subscribed = !!sub && Notification.permission === 'granted'; base.endpoint = sub ? sub.endpoint : ''; return base;
    }).catch(function () { return base; });
  }
  function sendState() { state().then(send); }
  function keyBytes(k) {
    var s = k.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '=';
    var raw = atob(s), out = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
    return out;
  }
  function subscribe(key) {
    Promise.resolve(Notification.requestPermission()).then(function (p) {
      if (p !== 'granted') { send({ type: 'modam-push-error', message: '알림이 허용되지 않았습니다. 나중에 기기 설정에서 켤 수 있습니다.' }); sendState(); return; }
      return swReady.then(function (reg) {
        return reg.pushManager.getSubscription().then(function (old) {
          return old || reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(key) });
        });
      }).then(function (sub) { send({ type: 'modam-push-sub', endpoint: sub.endpoint, device: deviceName() }); sendState(); });
    }).catch(function () { send({ type: 'modam-push-error', message: '이 기기에서 알림을 켜지 못했습니다. 잠시 후 다시 시도하여 주십시오.' }); sendState(); });
  }
  if (supported) {
    navigator.serviceWorker.addEventListener('message', function (ev) {
      var d = ev.data || {};
      if (d.type === 'modam-go' && /^[a-z]+$/.test(String(d.screen || ''))) send({ type: 'modam-go', screen: d.screen });
    });
  }
  window.addEventListener('message', function (ev) {
    if (ev.origin !== location.origin || ev.source !== window) return;
    var d = ev.data;
    if (!d || typeof d.type !== 'string') return;
    if (d.type === 'modam-push-hello') sendState();
    else if (d.type === 'modam-push-ask' && supported && /^[A-Za-z0-9_-]{80,100}$/.test(String(d.key || ''))) { pendingKey = d.key; subscribe(pendingKey); }
    else if (d.type === 'modam-push-off' && supported) {
      swReady.then(function (reg) { return reg.pushManager.getSubscription(); }).then(function (sub) { return sub && sub.unsubscribe(); }).then(sendState, sendState);
    }
  });
})();

;
(function(){var m=/[?&]go=([a-z]+)/.exec(location.search);var mv=document.getElementById('mainView');if(m&&mv)mv.setAttribute('data-go',m[1]);})();
ModamApp.start();