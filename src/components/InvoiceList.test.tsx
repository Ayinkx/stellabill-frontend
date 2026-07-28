import { render, screen } from '@testing-library/react';
import InvoiceList from './InvoiceList';

describe('InvoiceList print presentation', () => {
  it('renders print-ready structure for invoice history', () => {
    render(
      <InvoiceList
        invoices={[
          {
            id: 'INV-1001',
            date: '2026-07-28',
            status: 'paid',
            total: '$120.00',
            currency: 'USD',
          },
        ]}
      />
    );

    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText('Billing history')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /download invoice/i }).length).toBeGreaterThan(0);
  });
});
