import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

@Component({
  selector: 'app-services',
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrls: [],
})
export class ServicesComponent {
  // Signal to track the currently active hovered service
  activeServiceId = signal<string | null>('01');

  servicesList: ServiceItem[] = [
    {
      id: '01',
      num: '01',
      title: 'ARCHITECTURE',
      subtitle: 'STRUCTURAL MONUMENTS & VOLUMES',
      description: 'We design full-scale spatial structures, emphasizing geometric alignment, material mass, and contextual response. From schematic blueprints to construction coordination, we forge permanent architectural landmarks.',
      deliverables: ['Schematic Design & Mapping', 'Massing & Structural Models', 'Regulatory & Permit Drawings', 'Construction Supervision']
    },
    {
      id: '02',
      num: '02',
      title: 'INTERIOR DESIGN',
      subtitle: 'MICRO-SPATIAL GEOMETRIES',
      description: 'Our interior approach is a continuation of the architectural shell. We sculpt volumes, manipulate light, select premium tactile materials, and construct bespoke furniture objects tailored specifically to the space.',
      deliverables: ['Bespoke Millwork & Furniture', 'Materiality & Texturing Schemes', 'Spatial Light Mapping', 'Furniture Curation & Sourcing']
    },
    {
      id: '03',
      num: '03',
      title: 'CONSULTATION',
      subtitle: 'STRATEGIC LAND & SPATIAL PLANNING',
      description: 'We advise developers, visionaries, and individuals on site selection, spatial optimization, feasibility, and architectural positioning before structural projects are initiated.',
      deliverables: ['Site Feasibility Audits', 'Volumetric Concept Feasibility', 'Material Curation Advisory', 'Sustainability & Environmental Fit']
    }
  ];

  setActive(id: string | null) {
    this.activeServiceId.set(id);
  }

  toggleActive(id: string, event: MouseEvent) {
    event.stopPropagation();
    if (this.activeServiceId() === id) {
      this.activeServiceId.set(null);
    } else {
      this.activeServiceId.set(id);
    }
  }
}
