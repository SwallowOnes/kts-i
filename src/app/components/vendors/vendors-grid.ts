import { Component, computed, input, output } from '@angular/core';
import { Brand } from '../../data/vendors.data';

@Component({
  selector: 'app-vendors-grid',
  templateUrl: './vendors-grid.html',
  styleUrl: './vendors-grid.scss',
})
export class VendorsGrid {
  readonly brands = input.required<readonly Brand[]>();
  readonly expandedBrandId = input<string | null>(null);
  readonly selectedBrandId = input<string | null>(null);
  readonly displayedBrandId = input<string | null>(null);
  readonly detailsClosing = input(false);
  readonly isCompactLayout = input(false);

  readonly expandToggle = output<string>();
  readonly brandSelect = output<string>();
  readonly hover = output<string>();

  readonly rows = computed(() => {
    const brands = this.brands();
    const rows: (readonly Brand[])[] = [];

    for (let index = 0; index < brands.length; index += 2) {
      rows.push(brands.slice(index, index + 2));
    }

    return rows;
  });

  displayedBrandForRow(row: readonly Brand[]): Brand | null {
    const displayedBrandId = this.displayedBrandId();
    return row.find((brand) => brand.id === displayedBrandId) ?? null;
  }
}
