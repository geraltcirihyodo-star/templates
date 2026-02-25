
		        (function () {
		            "use strict";
		
		            const metaNumber = document.querySelector('meta[name="whatsapp"]');
		            const metaTemplate = document.querySelector('meta[name="whatsapp-template"]');
		            if (!metaNumber) return;
		
		            const raw = (metaNumber.content || "").trim();
		            const onlyDigits = raw.replace(/[^\d]/g, "");
		            const withCc = onlyDigits.startsWith("39") ? onlyDigits : ("39" + onlyDigits);
		            const digits = withCc;
		            const template = metaTemplate && metaTemplate.content ? metaTemplate.content : "";
		            const waHref = (dig) => "https://wa.me/" + dig;
		
		            const modalEl = document.getElementById("bookingModal");
		            if (!modalEl) return;
		
		            let initialized = false;
		            let checkin = "";
		            let checkout = "";
		
		            function initBookingEngineOnce() {
		                if (initialized) return;
		                initialized = true;
		
		                const inlineEl = document.getElementById("inline_calendar");
		                if (inlineEl && window.Litepicker) {
		                    const desktopPicker = new Litepicker({
		                        element: inlineEl,
		                        singleMode: false,
		                        numberOfMonths: 2,
		                        numberOfColumns: 2,
		                        format: "YYYY-MM-DD",
		                        autoApply: true,
		                        inlineMode: true,
		                        minDate: new Date(),
		                        lang: "it-IT"
		                    });
		                    desktopPicker.on("selected", (d1, d2) => {
		                        checkin = d1 ? d1.format("YYYY-MM-DD") : "";
		                        checkout = d2 ? d2.format("YYYY-MM-DD") : "";
		                    });
		                }
		
		                const mobileInput = document.getElementById("mobile_date_input");
		                if (mobileInput && window.Litepicker) {
		                    const mobilePicker = new Litepicker({
		                        element: mobileInput,
		                        singleMode: false,
		                        numberOfMonths: 1,
		                        numberOfColumns: 1,
		                        format: "YYYY-MM-DD",
		                        autoApply: true,
		                        inlineMode: false,
		                        minDate: new Date(),
		                        lang: "it-IT"
		                    });
		                    mobilePicker.on("selected", (d1, d2) => {
		                        checkin = d1 ? d1.format("YYYY-MM-DD") : "";
		                        checkout = d2 ? d2.format("YYYY-MM-DD") : "";
		                        if (checkin && checkout) mobileInput.value = `${checkin} - ${checkout}`;
		                    });
		                }
		
		                modalEl.querySelectorAll(".qty-btn").forEach((btn) => {
		                    btn.addEventListener("click", () => {
		                        const target = document.getElementById(btn.dataset.target);
		                        if (!target) return;
		                        const step = parseInt(btn.dataset.step, 10);
		                        const min = parseInt(target.min || 0, 10);
		                        const cur = parseInt(target.value || 0, 10);
		                        target.value = Math.max(min, cur + step);
		                    });
		                });
		
		                const form = document.getElementById("bookingform");
		                if (!form) return;
		
		                form.addEventListener("submit", (e) => {
		                    e.preventDefault();
		
		                    const alloggio = document.getElementById("alloggio")?.value || "";
		                    const name = (document.getElementById("name_booking")?.value || "").trim();
		                    const adults = document.getElementById("adults_booking")?.value || "1";
		                    const children = document.getElementById("childs_booking")?.value || "0";
		
		                    if (!name || !checkin || !checkout) {
		                        alert("Compila nome e seleziona check-in / check-out.");
		                        return;
		                    }
		                    if (!digits || !template) {
		                        alert("Numero WhatsApp o template non configurati nei meta.");
		                        return;
		                    }
		
		                    const bambiniPart = parseInt(children, 10) > 0 ? ` e ${children} bambini` : "";
		                    const msg = template
		                        .replace("{name}", name)
		                        .replace("{alloggio}", alloggio)
		                        .replace("{checkin}", checkin)
		                        .replace("{checkout}", checkout)
		                        .replace("{adults}", adults)
		                        .replace("{bambini}", bambiniPart);
		
		                    window.open(waHref(digits) + "?text=" + encodeURIComponent(msg), "_blank");
		                });
		            }
		
		            modalEl.addEventListener("shown.bs.modal", initBookingEngineOnce);
		        })();
		    