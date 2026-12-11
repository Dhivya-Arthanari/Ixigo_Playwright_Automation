import base from '@playwright/test';
export const customtest=base.test.extend({
    logindata:{
        mobileNumber:'8681057874'
    }
}
)