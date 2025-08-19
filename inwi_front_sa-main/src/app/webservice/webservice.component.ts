import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-webservices',
  templateUrl: './webservice.component.html',
  styleUrls: ['./webservice.component.scss']
})
export class WebservicesComponent {
  constructor(public modalService: NgbModal) {}

  webservices: { name: string; selected: boolean }[] = [
    { name: 'DeleteSubscriber', selected: false },
    { name: 'CreateSubscriber', selected: false },
    { name: 'ActivationSubscriber', selected: false },
    { name: 'AdjustAccount', selected: false },
    { name: 'ChangeSubOffering(Switch)', selected: false },
    { name: 'QueryBalance', selected: false },
    { name: 'QCI:QueryCustomerInfo (BcServicesBinding)', selected: false },
    { name: 'SubscribeAppendantProduct to Notify PCRF', selected: false },
    { name: 'AddMemberToVPNGroup', selected: false },
    { name: 'DeleteMemberFromVPNGroup', selected: false },
    { name: 'Payment', selected: false },
    { name: 'ServiceHandleFee', selected: false },
    { name: 'Star recharge', selected: false },
    { name: 'RechargeVoucher', selected: false },
    { name: 'RechargeCard (Arservicesbinding)', selected: false }
  ];

  formData = {
    numero: '',
    balance: null,
    profil: '',
    subproduct: '',
    star: '',
    dateExpBalance: '',
    dateExpProduct: '',
    ancienneteClient: '',
    description: ''
  };

  onCheckboxChange(index: number, event: any) {
    this.webservices[index].selected = event.target.checked;
  }

  onFileUpload(event: any) {
    const file = event.target.files[0];
    if (file) {
      console.log('Fichier uploadé:', file.name);
      // Traitement du fichier ici
    }
  }

  selectAll(state: boolean) {
    this.webservices.forEach(ws => ws.selected = state);
  }

  getSelectedCount(): number {
    return this.webservices.filter(ws => ws.selected).length;
  }

  openModal(content: any) {
    const selected = this.webservices.filter(ws => ws.selected);
    if (selected.length === 0) {
      alert('Veuillez sélectionner au moins un Web Service.');
      return;
    }

    this.modalService.open(content, { backdrop: 'static' });
  }

  executeWebServices(modalRef: any) {
    const selected = this.webservices.filter(ws => ws.selected);
    const payload = {
      services: selected.map(ws => ws.name),
      parameters: this.formData
    };

    console.log('Exécution envoyée au backend:', payload);
    // Exemple API :
    // this.http.post('/api/execute', payload).subscribe(res => console.log(res));

    modalRef.close();
    alert('✅ Web Services en cours d\'exécution');
  }
}
