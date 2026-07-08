function rhpShow(id, on) {
    var el = document.getElementById(id);
    if (el) el.style.display = on ? '' : 'none';
}

window.rhpReg = {
    sync: function () {
        var landlordRadio = document.getElementById('reg-role-landlord');
        var isLandlord = !!landlordRadio && landlordRadio.checked;
        rhpShow('reg-entity-block', isLandlord);
        var ent = document.getElementById('reg-entity-select');
        var v = ent ? ent.value : 'Individual';
        rhpShow('reg-requisites', isLandlord && v !== 'Individual');
        rhpShow('reg-company', isLandlord && v === 'LegalEntity');
    }
};

window.rhpProfile = {
    sync: function () {
        var ent = document.getElementById('profile-entity-select');
        if (!ent) return;
        var v = ent.value;
        rhpShow('prof-requisites', v !== 'Individual');
        rhpShow('prof-company', v === 'LegalEntity');
    }
};

function rhpBindOnce(id, handler) {
    var el = document.getElementById(id);
    if (el && !el.dataset.rhpBound) {
        el.dataset.rhpBound = '1';
        el.addEventListener('change', handler);
    }
}

function rhpBindToggles() {
    rhpBindOnce('reg-role-tenant', rhpReg.sync);
    rhpBindOnce('reg-role-landlord', rhpReg.sync);
    rhpBindOnce('reg-entity-select', rhpReg.sync);
    rhpBindOnce('profile-entity-select', rhpProfile.sync);

    try { rhpReg.sync(); } catch (e) { }
    try { rhpProfile.sync(); } catch (e) { }
}

rhpBindToggles();

if (window.Blazor && typeof window.Blazor.addEventListener === 'function') {
    window.Blazor.addEventListener('enhancedload', rhpBindToggles);
}
