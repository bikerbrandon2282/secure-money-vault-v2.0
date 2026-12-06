/* Javascript that only pertains to the transactions page
   This file is for the transaction table CRUD functionality.
*/

const submitButton = document.getElementById("save-transaction-btn");


/**
 * Initializes edit functionality for the provided edit buttons.
 *
 * For each button in the `editButtons` collection:
 * - Retrieves the associated transaction's ID upon click.
 * - Fetches the content of the corresponding transaction.
 * - Populates the transaction form with the chosen trnasaction's content for editing.
 * - Updates the submit button's text to "Update".
 * - Sets the form's action attribute to the `edit_comment/{transactionId}` endpoint.
 */
document.querySelectorAll('.edit-btn').forEach(button => {
  button.addEventListener('click', function () {

    const row = this.closest('tr');
    document.getElementById('transaction-form').scrollIntoView({ behavior: 'smooth' });

    document.getElementById('transaction-id').value = row.dataset.id;

    document.getElementById('id_description').value = row.dataset.description;

    document.getElementById('id_amount').value = row.dataset.amount;

    document.getElementById('id_type').value = row.dataset.type;

    document.getElementById('id_date').value = row.dataset.date;

    document.getElementById('id_category').value = row.dataset.category;

    submitButton.innerText = "Update";
    
  });
});
/**
* Initializes deletion functionality for the provided delete buttons.
* 
* For each button in the `deleteButtons` collection:
* - Retrieves the associated transaction's ID upon click.
* - Updates the `deleteConfirm` link's href to point to the 
* deletion endpoint for the specific transaction.
* - Displays a confirmation modal (`deleteModal`) to prompt 
* the user for confirmation before deletion.
*/

document.addEventListener('DOMContentLoaded', () => {

  const deleteConfirm = document.getElementById("deleteConfirm");
  

  document.querySelectorAll('.delete-btn').forEach(button => {
    button.addEventListener('click', function () {
      const deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
      const row = this.closest('tr');
      const transactionId = row.dataset.id;
      deleteConfirm.href = `delete_transaction/${transactionId}`;
      deleteModal.show();
    });
  });
});
