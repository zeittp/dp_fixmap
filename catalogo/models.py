from django.db import models

class Catalogo(models.Model):
    id_catalogo = models.AutoField(primary_key=True)
    erro =  models.TextField()
    causa = models.TextField()
    correcao = models.TextField()
    data = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.erro