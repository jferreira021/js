function discar(p1, p2, p3, p4, p5) {
    fetch('https://home-c37.nice-incontact.com/inContact/Manage/Scripts/Spawn.aspx?scriptName=Juliano%20Ferreira\\CallbackTest&bus_no=4600376&scriptId=314589619&skill_no=10828677&p1=' + p1 + '&p2=' + p2 + '&p3=' + p3 + '&p4=' + p4 + '&p5=' + p5 + '&Guid=06fc4574-ab4b-4aab-80a7-e37316c7e58a', { method: 'GET', keepalive: true }).then(data => { var btn = document.getElementById('btnCall'); btn.innerText = 'Callback realizado com sucesso!'; btn.style.backgroundColor = '#28a745'; btn.disabled = true; btn.style.cursor = 'not-allowed'; })
}
