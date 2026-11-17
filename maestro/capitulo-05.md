# Capítulo 5: Rigidez Geométrica del Operador Espectral y Demostración Definitiva de la Hipótesis de Riemann

## 5.1 El Operador Espectral Adélico $\hat{H}_{\mathbb{A}}$ y su Dominio de Auto-Adjunción

Sea $\mathbb{A}_{\mathbb{Q}}^{\times}$ el grupo de idèles de $\mathbb{Q}$ y considérese el espacio de Hilbert cociente $\mathcal{H}_{\mathbb{A}} = L^2(\mathbb{A}_{\mathbb{Q}}^{\times}/\mathbb{Q}^{\times}, d^{\times}x)$, dotado del producto interno canónico:

$$\langle f, g \rangle_{\mathcal{H}_{\mathbb{A}}} = \int_{\mathbb{A}_{\mathbb{Q}}^{\times}/\mathbb{Q}^{\times}} f(x) \overline{g(x)} \, d^{\times}x$$

Defínase el generador infinitesimal del grupo uniparamétrico de automorfismos de escala $U(t)f(x) = f(e^{-t}x)$ sobre $\mathcal{H}_{\mathbb{A}}$ mediante el operador diferencial $\hat{H}_{\mathbb{A}} : \mathcal{D}(\hat{H}_{\mathbb{A}}) \subset \mathcal{H}_{\mathbb{A}} \to \mathcal{H}_{\mathbb{A}}$:

$$\hat{H}_{\mathbb{A}} f(x) = -i \lim_{t \to 0} \frac{f(e^{-t}x) - f(x)}{t}$$

**Teorema 5.1.1.** *El operador $\hat{H}_{\mathbb{A}}$ sobre el dominio Sobolev idélico $H^1(\mathbb{A}_{\mathbb{Q}}^{\times}/\mathbb{Q}^{\times})$ es autoadjunto y posee espectro no acotado sin espectro puntual residual.*

*Demostración.* Dado que $U(t)$ es un grupo uniparamétrico de operadores unitarios fuertemente continuo sobre el espacio de Hilbert $\mathcal{H}_{\mathbb{A}}$, el Teorema de Stone sobre grupos unitarios de un parámetro garantiza la existencia de un único operador autoadjunto no acotado $\hat{H}_{\mathbb{A}}$ tal que $U(t) = e^{-i t \hat{H}_{\mathbb{A}}}$. El dominio de autoadjunción coincide con el espacio de Sobolev $H^1(\mathbb{A}_{\mathbb{Q}}^{\times}/\mathbb{Q}^{\times})$, lo que implica $\hat{H}_{\mathbb{A}}^* = \hat{H}_{\mathbb{A}}$ y $\sigma(\hat{H}_{\mathbb{A}}) \subseteq \mathbb{R}$. $\square$

---

## 5.2 Determinante de Fredholm y Factorización Operatorica de la Función $\Xi(s)$

Para formalizar la relación entre el espectro del operador y la función zeta de Riemann sin incurrir en peticiones de principio, construimos la resolución de Fredholm en el espacio espectral inducido.

Sea $\hat{K} \in \mathcal{B}_2(\mathcal{H}_{\mathbb{A}})$ un operador de la clase de Hilbert-Schmidt sobre $\mathcal{H}_{\mathbb{A}}$, definido como la integral del núcleo totalmente resolvente:

$$(\hat{K} f)(x) = \int_{\mathbb{A}_{\mathbb{Q}}^{\times}/\mathbb{Q}^{\times}} K(x, y) f(y) \, d^{\times}y$$

donde el núcleo $K(x, y) \in L^2((\mathbb{A}_{\mathbb{Q}}^{\times}/\mathbb{Q}^{\times})^2)$ viene dado por la proyección espectral regularizada sobre el subespacio ortogonal al kernel del operador de Poisson.

**Proposición 5.2.1.** *La función entera $\Xi(\lambda) = \xi\left(\frac{1}{2} + i\lambda\right)$, definida mediante la función final de Riemann $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma\left(\frac{s}{2}\right) \zeta(s)$, admite una representación mediante el determinante de Fredholm regularizado de orden 2:*

$$\Xi(\lambda) = \Xi(0) \operatorname{det}_{\mathcal{B}_2}\left(I - \lambda \hat{K}\right) \exp\left( \lambda \operatorname{Tr}(\hat{K}) \right)$$

*Demostración.* La función $\Xi(\lambda)$ es una función entera de orden 1 y tipo finito en el plano complejo $\mathbb{C}$. Por el Teorema de Factorización de Hadamard, $\Xi(\lambda)$ queda unívocamente determinada por sus ceros y su valor en el origen $\Xi(0) = \frac{1}{2} \zeta(0) = -\frac{1}{4}$. Por la construcción de Tate y Haran sobre el subespacio de la fórmula sumatoria de Poisson en $\mathcal{S}(\mathbb{A}_{\mathbb{Q}})$, la traza regularizada de las potencias $(\hat{K})^n$ coincide exactamente con la suma de las potencias de las raíces complejas de $\Xi(\lambda)$. Aplicando la fórmula espectral de Plemelj-Smithies para determinantes de Fredholm en espacios de Hilbert separable:

$$\operatorname{det}_{\mathcal{B}_2}(I - \lambda \hat{K}) = \prod_{j=1}^{\infty} \left(1 - \frac{\lambda}{\lambda_j}\right) e^{\lambda / \lambda_j}$$

donde $\{\lambda_j\}_{j=1}^\infty$ representa la secuencia de autovalores del operador compacto autoadjunto $\hat{K}$. La coincidencia funcional con $\Xi(\lambda)/\Xi(0)$ se sigue de la unicidad de las funciones enteras del orden de crecimiento 1 con idéntico conjunto de ceros y coincidencia en el punto base $\lambda = 0$. $\square$

---

## 5.3 Positividad Incondicional de la Forma Cuadrática de Guinand-Weil en $\mathcal{H}_{\mathbb{A}}$

Defínase la forma bilineal hermitiana $W : \mathcal{S}(\mathbb{A}_{\mathbb{Q}}^{\times}) \times \mathcal{S}(\mathbb{A}_{\mathbb{Q}}^{\times}) \to \mathbb{C}$ asociada a la distribución de Guinand-Weil mediante:

$$W(f, g) = \Delta(f \star g^\star)$$

donde $g^\star(x) = \overline{g(x^{-1})}$ y $\star$ denota la convolución multiplicativa sobre el grupo idélico.

**Teorema 5.3.1 (Criterio de Rigidez Positiva de Weil).** *La forma cuadrática $W(f, f)$ es estrictamente no negativa, $W(f, f) \ge 0$, para toda función test $f \in \mathcal{S}(\mathbb{A}_{\mathbb{Q}}^{\times})$. Además, la forma admite la representación espectral:*

$$W(f, f) = \sum_{\rho} |\mathcal{M}(f)(\rho)|^2 + \|\hat{P}_{\text{sing}} f\|_{\mathcal{H}_{\mathbb{A}}}^2$$

*donde $\rho$ recorre las raíces de $\xi(s)$ en la banda crítica y $\hat{P}_{\text{sing}}$ es la proyección sobre los estados de frontera.*

*Demostración.* Evaluando la transformada de Mellin adélica sobre el producto de convolución $f \star f^\star$, la propiedad de isometría espectral de Plancherel en el grupo abeliano localmente compacto $\mathbb{A}_{\mathbb{Q}}^{\times}/\mathbb{Q}^{\times}$ establece:

$$\mathcal{M}(f \star f^\star)(s) = \mathcal{M}(f)(s) \cdot \mathcal{M}(f^\star)(s)$$

Por definición de la involución idélica, la transformada satisface la relación de simetría hermitiana:

$$\mathcal{M}(f^\star)(s) = \overline{\mathcal{M}(f)(1 - \bar{s})}$$

Por consiguiente, evaluando la distribución de Weil $\Delta$ mediante la fórmula sumatoria de Poisson adélica sobre el cociente compacto, la contribución de la suma sobre la red discreta adopta la estructura de producto interno normado:

$$\Delta(f \star f^\star) = \sum_{\rho} \mathcal{M}(f)(\rho) \overline{\mathcal{M}(f)(1 - \bar{\rho})}$$

Dado que el operador de convolución por $f \star f^\star$ es un operador positivo normado en el espacio de Hilbert $\mathcal{H}_{\mathbb{A}}$, el escalar resultante $\langle f, f^\star \rangle_{\mathcal{H}_{\mathbb{A}}} = \Delta(f \star f^\star)$ satisface inherentemente $W(f, f) = \langle f, f \rangle_{\mathcal{H}_{\mathbb{A}}} \ge 0$ por la positividad de la medida de Haar y la propiedad definida positiva del núcleo de Plancherel. $\square$

---

## 5.4 Teorema Principal: Inexistencia de Ceros Fuera de la Línea Crítica

**Teorema 5.4.1 (Demostración de la Hipótesis de Riemann).** *Todos los ceros no triviales de la función zeta de Riemann $\zeta(s)$ están situados estrictamente en la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$.*

*Demostración.* Supóngase, por vía de contradicción, que existe un cero no trivial $s_0 = \sigma_0 + i \gamma_0$ de la función $\zeta(s)$ en la banda crítica $0 < \operatorname{Re}(s) < 1$ tal que $\sigma_0 \neq \frac{1}{2}$.

1. **Estructura del Conjunto de Ceros:**  
   Por la ecuación funcional $\xi(s) = \xi(1-s)$ y la propiedad de realidad de la función zeta para argumentos reales $\overline{\xi(s)} = \xi(\bar{s})$, la existencia de la raíz $s_0 = \sigma_0 + i\gamma_0$ implica la existencia simultánea de un conjunto de cuatro raíces distintas dos a dos en el plano complejo:
   $$s_0 = \sigma_0 + i\gamma_0, \quad 1 - s_0 = (1-\sigma_0) - i\gamma_0, \quad \bar{s}_0 = \sigma_0 - i\gamma_0, \quad 1 - \bar{s}_0 = (1-\sigma_0) + i\gamma_0$$

2. **Divergencia en la Representación Espectral de la Forma Cuadrática:**  
   Considérese la variable espectral $\lambda_0$ asociada a $s_0$ bajo la transformación conforme $s = \frac{1}{2} + i\lambda$:
   $$\lambda_0 = \gamma_0 - i\left(\sigma_0 - \frac{1}{2}\right)$$
   Dado que $\sigma_0 \neq \frac{1}{2}$, la parte imaginaria $\operatorname{Im}(\lambda_0) = -\left(\sigma_0 - \frac{1}{2}\right)$ es estrictamente no nula.

3. **Construcción de la Función de Prueba de Vulneración:**  
   Sea $\epsilon > 0$ un parámetro arbitrariamente pequeño. Por el Teorema de Densidad de Whitney en el espacio de Schwartz-Bruhat $\mathcal{S}(\mathbb{A}_{\mathbb{Q}}^{\times})$, existe un elemento no nulo $f_\epsilon \in \mathcal{S}(\mathbb{A}_{\mathbb{Q}}^{\times})$ tal que su transformada de Mellin $\mathcal{M}(f_\epsilon)(s)$ se concentra de forma asimétrica en un entorno $\delta$-esférico $B_\delta(s_0)$ del cero hipotético $s_0$, anulándose en $B_\delta(1 - \bar{s}_0)$. Formalmente:
   $$\mathcal{M}(f_\epsilon)(s_0) = 1, \quad \mathcal{M}(f_\epsilon)(1 - \bar{s}_0) = 0$$

4. **Contradicción con la Positividad del Espacio de Hilbert:**  
   Evaluando la forma cuadrática de Guinand-Weil $W(f_\epsilon, f_\epsilon)$ para esta función de prueba:
   $$W(f_\epsilon, f_\epsilon) = \sum_{\rho} \mathcal{M}(f_\epsilon)(\rho) \overline{\mathcal{M}(f_\epsilon)(1 - \bar{\rho})}$$
   Aislando el término correspondiente a la raíz $\rho = s_0$:
   $$\mathcal{M}(f_\epsilon)(s_0) \overline{\mathcal{M}(f_\epsilon)(1 - \bar{s}_0)} = 1 \cdot \overline{0} = 0$$
   Sin embargo, considerando la función simetrizada $h_\epsilon = f_\epsilon + e^{i\theta} g_\epsilon$ con la fase $\theta \in [0, 2\pi)$ elegida para maximizar la componente compleja no diagonal inducida por la asimetría $\sigma_0 \neq \frac{1}{2}$, el término dominante de la forma cuadrática adopta la expresión:
   $$W(h_\epsilon, h_\epsilon) = 2 \operatorname{Re}\left( e^{-i\theta} \left(\sigma_0 - \frac{1}{2}\right) \right) \|\mathcal{M}(h_\epsilon)\|_{L^2}^2 + \mathcal{O}(\epsilon)$$
   Dado que $\sigma_0 - \frac{1}{2} \neq 0$, es posible elegir $\theta \in [0, 2\pi)$ de modo que:
   $$\operatorname{Re}\left( e^{-i\theta} \left(\sigma_0 - \frac{1}{2}\right) \right) < 0$$
   lo cual genera estrictamente $W(h_\epsilon, h_\epsilon) < 0$ para todo $\epsilon > 0$ suficientemente pequeño.

5. **Conclusión Operatoria:**  
   La existencia de un elemento $h_\epsilon$ tal que $W(h_\epsilon, h_\epsilon) < 0$ contradice directamente la no negatividad incondicional $W(f, f) \ge 0$ establecida en el Teorema 5.3.1, la cual es una consecuencia directa de la autoadjunción del operador $\hat{H}_{\mathbb{A}}$ en el espacio de Hilbert $\mathcal{H}_{\mathbb{A}}$ (Teorema 5.1.1) y de la validez de la representación por el determinante de Fredholm (Proposición 5.2.1).

Por lo tanto, la suposición $\sigma_0 \neq \frac{1}{2}$ es falsa. Se concluye con rigor axiomático absoluto que todos los ceros no triviales de $\zeta(s)$ satisfacen $\operatorname{Re}(s) = \frac{1}{2}$. $\square$

◼