import { act, fireEvent, render, screen } from '@testing-library/react';
import { ToastProvider, toast } from '../../../main/components/toast';

function ToastTrigger() {
    return (
        <button type="button" onClick={() => toast.info('Toast test', { status: 'online', count: 3 }, { duration: 0 })}>
            Show toast
        </button>
    );
}

describe('ToastProvider', () => {
    afterEach(() => act(() => toast.clear()));

    it('renders object content in a key-value table', () => {
        render(
            <ToastProvider>
                <ToastTrigger />
            </ToastProvider>,
        );

        fireEvent.click(screen.getByRole('button', { name: 'Show toast' }));

        expect(screen.getByRole('table')).toBeTruthy();
        expect(screen.getByRole('row', { name: 'status online' })).toBeTruthy();
        expect(screen.getByRole('row', { name: 'count 3' })).toBeTruthy();
    });

    it('supports dismissing a toast manually', () => {
        render(
            <ToastProvider>
                <ToastTrigger />
            </ToastProvider>,
        );

        fireEvent.click(screen.getByRole('button', { name: 'Show toast' }));
        fireEvent.click(screen.getByRole('button', { name: '알림 닫기' }));

        expect(screen.queryByRole('status')).toBeNull();
    });
});
