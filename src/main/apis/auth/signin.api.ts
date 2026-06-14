import { EdgeApiRequestBuilder } from '@apis/base/api-request.instance';
import { Sign } from './signin.model';

export const postSignin = EdgeApiRequestBuilder()
    .setMethod('POST')
    .setPath(() => `/auth/signin`)
    .setBody<Sign>()
    .build();
