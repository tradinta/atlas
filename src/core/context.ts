import { AsyncLocalStorage } from 'async_hooks';

export interface ContextStore {
    tenantId?: string;
    userId?: string;
}

const asyncLocalStorage = new AsyncLocalStorage<ContextStore>();

export const context = {
    getStore: () => asyncLocalStorage.getStore(),
    run: (store: ContextStore, callback: () => void) => asyncLocalStorage.run(store, callback),
    getTenantId: () => asyncLocalStorage.getStore()?.tenantId,
    setTenantId: (tenantId: string) => {
        const store = asyncLocalStorage.getStore();
        if (store) {
            store.tenantId = tenantId;
        }
    },
};
