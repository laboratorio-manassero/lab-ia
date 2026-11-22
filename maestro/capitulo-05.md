# Capítulo 5: Descomposición Espectral en Subespacios de Paridad Modular

## 5.1 Proyectores Ortogonales de Simetría Modular
La involución unitaria $S: \mathcal{H}_0 \to \mathcal{H}_0$, introducida en el Capítulo 4, induce una estructura ortogonal invariante sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(0, \infty; dx)$.

### Definición 5.1 (Proyectores de Paridad $P_+$ y $P_-$)
Se definen los operadores lineales $P_+, P_-: \mathcal{H}_0 \to \mathcal{H}_0$ para todo elemento $f \in \mathcal{H}_0$ mediante las combinaciones:
$$P_+ := \frac{1}{2}(I + S), \quad P_- := \frac{1}{2}(I - S),$$
donde $I$ denota el operador identidad sobre $\mathcal{H}_0$.

---

## 5.2 Descomposición Ortogonal de $\mathcal{H}_0$ e Invariancia Espectral
Analizamos la descomposición en suma directa ortogonal del espacio de Hilbert y la acción proyectiva asociada sobre el dominio espectral de la transformada de Mellin.

### Teorema 5.1 (Descomposición en Suma Directa y Proyección de Mellin)
Los operadores $P_+$ y $P_-$ son proyectores ortogonales autoadjuntos que satisfacen $P_+ + P_- = I$, $P_+ P_- = P_- P_+ = 0$, determinando la descomposición ortogonal:
$$\mathcal{H}_0 = \mathcal{H}_+ \oplus \mathcal{H}_-, \quad \mathcal{H}_\pm = P_\pm(\mathcal{H}_0) = \{f \in \mathcal{H}_0 \mid S f = \pm f\}.$$
Además, para toda $f \in \mathcal{H}_0$, la transformada de Mellin en la línea crítica $\mathcal{M}_{1/2}$ satisface la relación:
$$(\mathcal{M}_{1/2} P_\pm f)(\gamma) = \frac{1}{2} \left( (\mathcal{M}_{1/2} f)(\gamma) \pm (\mathcal{M}_{1/2} f)(-\gamma) \right), \quad \text{casi en todo } \gamma \in \mathbb{R}.$$

#### Demostración
Dado que $S^* = S$ y $S^2 = I$ por el Teorema 4.1, evaluamos la autoadjunticidad y la idempotencia del operador $P_+$:
$$P_+^* = \frac{1}{2}(I^* + S^*) = \frac{1}{2}(I + S) = P_+,$$
$$P_+^2 = \frac{1}{4}(I + S)^2 = \frac{1}{4}(I + 2S + S^2) = \frac{1}{4}(2I + 2S) = P_+.$$
De manera idéntica se verifica $P_-^* = P_-$ y $P_-^2 = P_-$. La ortogonalidad mutua se deduce de:
$$P_+ P_- = \frac{1}{4}(I + S)(I - S) = \frac{1}{4}(I - S^2) = 0 = P_- P_+.$$
Por consiguiente, $\mathcal{H}_0 = \mathcal{H}_+ \oplus \mathcal{H}_-$ es una descomposición en suma directa de subespacios cerrados ortogonales. Si $f \in \mathcal{H}_+$, se tiene $P_+ f = f \implies S f = f$; recíprocamente, si $S f = f$, entonces $P_+ f = \frac{1}{2}(f + f) = f$, lo que establece la caracterización de $\mathcal{H}_+$ (y de igual modo para $\mathcal{H}_-$).

Finalmente, aplicando la linealidad de $\mathcal{M}_{1/2}$ y la propiedad de reflexión espectral $(\mathcal{M}_{1/2} S f)(\gamma) = (\mathcal{M}_{1/2} f)(-\gamma)$, se concluye:
$$(\mathcal{M}_{1/2} P_\pm f)(\gamma) = \mathcal{M}_{1/2}\left(\frac{1}{2}(f \pm Sf)\right)(\gamma) = \frac{1}{2}\left( (\mathcal{M}_{1/2} f)(\gamma) \pm (\mathcal{M}_{1/2} f)(-\gamma) \right).$$
La descomposición ortogonal por paridad modular equivale así a la separación entre funciones pares e impares en el espacio espectral $L^2(\mathbb{R}, d\gamma)$. ◼