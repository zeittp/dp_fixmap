from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import generics 
from .models import Catalogo
from .serializers import CatalogoSerializer
from django.db.models import Q
from rest_framework import status



class CatalogoListCreate(generics.ListCreateAPIView):
    queryset = Catalogo.objects.all()
    serializer_class = CatalogoSerializer
    
class CatalogoDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Catalogo.objects.all()
    serializer_class = CatalogoSerializer
    
    
@api_view(['POST'])
def buscar_resposta(request):
    # Obtém o termo da requisição
    termo = request.data.get('query')
    
    # Tratamento caso o usuário não envie o termo
    if not termo:
        return Response({"reply": "Por favor, informe um termo para busca."}, status=400)

    # Busca no banco (procura no campo 'erro' ou causa ou correcao'')
    resultados = Catalogo.objects.filter(
        Q(erro__icontains=termo) | Q(causa__icontains=termo)
    )
    print(f"Resultados encontrados: {resultados.count()}")
    print(f"Termo: {termo}")
    
    if resultados.exists():
        # Retorna o primeiro encontrado
        item = resultados.first()
        print(f"CAUSA: {item.correcao}")
        
        resposta = f"Erro: {item.erro}. Causa: {item.causa}. Correcao: {item.correcao}"
        
        print(f"AS RESPOSTAS FORAM: {resposta}")
        
        
        return Response({"reply": resposta})
    
    return Response({"reply": "Desculpe, não encontrei informações sobre isso na base."}, status=404)