import { Component, ViewEncapsulation } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormlyField, FormlyFieldConfig, FieldType, FormlyFormOptions } from '@ngx-formly/core';

type DropdownItem = {
  id: number;
  title: string;
  icon: string;
  checked: boolean;
}

const dropdownItems = [
  { id: 1, title: 'Married', icon: '', checked: false },
  { id: 2, title: 'Single', icon: '', checked: false },
]

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class AppComponent {
  title = 'mcb-angular-formly';
  currentDate: any = new Date()

  form = new FormGroup({});
  model = {};
  options: FormlyFormOptions;
  fields: FormlyFieldConfig[] =
    [
      {
        fieldGroupClassName: 'form-group-wrapper',
        fieldGroup:
          [
            {
              key: 'firstname',
              type: 'input',
              defaultValue: 'First',
              templateOptions: {
                type: 'text',
                label: 'First name',
                placeholder: 'Darshana',
                required: true
              },
              validation: {
                messages: {
                  required: "Please enter first name"
                }
              }
            },
            {
              key: 'middlename',
              type: 'input',
              templateOptions: {
                type: 'text',
                label: 'Middle name',
                required: true
              },
              validation: {
                messages: {
                  required: "Please enter middle name"
                }
              }

            },
            {
              key: 'lastname',
              type: 'input',
              templateOptions: {
                type: 'text',
                label: 'Last name',
                required: true
              },
              validation: {
                messages: {
                  required: "Please enter last name"
                }
              }
            },
            {
              key: 'email',
              type: 'input',
              templateOptions: {
                type: 'email',
                label: 'Email address',
                required: true,
                minLength: 6
              },
              validation: {
                messages: {
                  required: "Please enter email"
                }
              }
            },
            {
              key: 'age',
              type: 'input',
              templateOptions: {
                type: 'number',
                label: 'Age',
                required: true,
                maxLength: 2
              },
              validation: {
                messages: {
                  required: "Please enter age"
                }
              }
            },
            {
              key: 'password',
              type: 'input',
              templateOptions: {
                type: 'password',
                label: 'Password',
                required: true,
                maxLength: 6
              },
              validation: {
                messages: {
                  required: "Please enter age"
                }
              }
            },
            {
              key: 'married',
              type: 'select',
              hideExpression: '!model.age || model.age < 18',
              templateOptions: {
                type: 'select',
                label: 'Marrital status',
                placeholder: 'Select',
                required: true,
                options: dropdownItems
              },
              validation: {
                messages: {
                  required: "Please select marrital status"
                }
              }
            },
            {
              key: 'date',
              type: 'input',
              templateOptions: {
                type: 'date',
                label: 'Date',
                placeholder: 'enter date',
                required: true,
              },
              validation: {
                messages: {
                  required: "Please select date"
                }
              }
            },
            {
              key: 'gender',
              type: 'radio',
              templateOptions: {
                label: 'Gender',
                options: [{
                  id: 1,
                  title: 'Male',
                }, {
                  id: 2,
                  title: 'Female',
                }]
              },
              validation: {
                messages: {
                  required: "Please select gender"
                }
              }
            },
          ]
      }
    ]



  onsubmit(model: any) {
    console.log(model);
  }

  constructor() {

  }
}
