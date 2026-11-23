export const environment = {
  production: true,
  azureAd: {
    clientId: 'e2d52786-8292-433e-a464-d575268eca38',
    tenantId: '5fb0afd3-b475-47e9-862b-1ce06143be35',
    authority: 'https://login.microsoftonline.com/5fb0afd3-b475-47e9-862b-1ce06143be35',
    // TODO: reemplazar por el dominio real una vez desplegado el frontend.
    redirectUri: 'https://andesstay.example.com',
    postLogoutRedirectUri: 'https://andesstay.example.com/login',
  },
  apiScope: 'api://e2d52786-8292-433e-a464-d575268eca38/read',
  // TODO: reemplazar por la URL del API Gateway de AWS una vez desplegado.
  bffUrl: 'https://api.andesstay.example.com',
};
