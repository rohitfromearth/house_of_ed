import { setupApiLogging } from '@/lib/api/api-logger';
import { setupAuthInterceptor } from '@/lib/api/auth-interceptor';
import { freeapiClient } from '@/lib/api/freeapi-client';

setupApiLogging(freeapiClient, 'freeapi');
setupAuthInterceptor(freeapiClient);
