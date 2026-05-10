// ==UserScript==
// @name         FC2 Content - Show Video ID
// @namespace    http://tampermonkey.net/
// @version      1.4
// @description  在每个视频作者名后显示番号
// @author       You
// @match        https://adult.contents.fc2.com/*
// @grant        none
// @run-at       document-end
// ==/UserScript==

(function () {
    'use strict';

    function injectIds() {
        const cards = document.querySelectorAll('.c-cntCard-110-f:not([data-id-injected])');
        cards.forEach(card => {
            const sellerEl = card.querySelector('.c-cntCard-110-f_seller');
            if (!sellerEl) return;

            const link = card.querySelector('a[href*="/article/"]');
            if (!link) return;

            const match = link.href.match(/\/article\/(\d+)/);
            if (!match) return;

            const videoId = 'FC2-PPV-' + match[1];

            sellerEl.style.overflow = 'visible';
            sellerEl.style.whiteSpace = 'nowrap';

            const badge = document.createElement('span');
            badge.textContent = videoId;
            badge.style.cssText = [
                'margin-left:6px',
                'font-size:11px',
                'color:#fff',
                'background:#e5534b',
                'border-radius:3px',
                'padding:1px 5px',
                'vertical-align:middle',
                'white-space:nowrap',
                'font-weight:bold',
                'letter-spacing:0.5px',
                'cursor:default',
                'user-select:text',
            ].join(';');

            sellerEl.appendChild(badge);
            card.setAttribute('data-id-injected', '1');
        });
    }

    function startObserver() {
        injectIds();
        const observer = new MutationObserver(injectIds);
        observer.observe(document.body, { childList: true, subtree: true });
    }

    if (document.body) {
        startObserver();
    } else {
        document.addEventListener('DOMContentLoaded', startObserver);
    }
})();
