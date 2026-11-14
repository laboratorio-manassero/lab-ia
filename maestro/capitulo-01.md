# CAPÍTULO 1
## Geometría Intrínseca y Canónica del Ovillo de Manassero

---

### 1.1. Fundamentos Geométricos: La Variedad de Manassero

Sea la construcción del objeto geométrico fundamental denominado **El Ovillo de Manassero**, formalizado a través de una variedad diferencial bidimensional con frontera, orientable y equipada con una métrica riemanniana intrínseca no euclídea.

#### Definición 1.1 (Variedad de Manassero $\Sigma$)
Definimos la variedad topológica subyacente $\Sigma$ como el semiplano cerrado:

$$\Sigma = \{ (u,v) \in \mathbb{R}_{\ge 0} \times \mathbb{R} \}$$

cuya frontera diferencial unidimensional está dada por la recta vertical:

$$\partial\Sigma = \{ (0,v) : v \in \mathbb{R} \}$$

Equipamos a $\Sigma$ con el tensor métrico suave $g \in \Gamma(\operatorname{Sym}^2 T^*\Sigma)$, definido en coordenadas locales natales $(u,v)$ mediante la forma cuadrática:

$$g = g_{uu}(u,v) \, du \otimes du + g_{vv}(u,v) \, dv \otimes dv + g_{uv}(u,v) \, (du \otimes dv + dv \otimes du)$$

donde sus componentes están estrictamente dadas por:

$$g_{uu}(u,v) = \frac{Q(u,v)}{4}, \quad g_{vv}(u,v) = 1, \quad g_{uv}(u,v) = g_{vu}(u,v) = 0$$

con la función de escala métrica $Q: \Sigma \to \mathbb{R}_+$ definida por el polinomio estrictamente positivo:

$$Q(u,v) = 4a^2(1+u^2) + v^2, \quad \text{con } a > 0$$

#### Proposición 1.1 (Campos de Cotensión y Determinante Métrico)
*El determinante del tensor métrico $g$, su inverso $g^{-1}$ y el elemento de volumen autoduplicado $d\mu_g$ asociado admiten las siguientes expresiones analíticas exactas:*

$$\det g = g_{uu} g_{vv} - g_{uv}^2 = \frac{Q(u,v)}{4}$$

$$g^{-1} = g^{uu} \, \frac{\partial}{\partial u} \otimes \frac{\partial}{\partial u} + g^{vv} \, \frac{\partial}{\partial v} \otimes \frac{\partial}{\partial v}$$

*donde:*

$$g^{uu}(u,v) = \frac{4}{Q(u,v)}, \quad g^{vv}(u,v) = 1, \quad g^{uv}(u,v) = 0$$

*El elemento de medida riemanniano infinitesimal $d\mu_g$ en $\Sigma$ toma la forma:*

$$d\mu_g = \sqrt{\det g} \, du \, dv = \frac{1}{2}\sqrt{Q(u,v)} \, du \, dv$$

#### Definición 1.2 (Espacio de Hilbert del Sistema $\mathcal{H}$)
El espacio de estados cuántico-geométricos sobre el Ovillo de Manassero está constituido por el espacio de Hilbert $L^2$ ponderado con respecto a la medida natural $d\mu_g$:

$$\mathcal{H} = L^2(\Sigma, d\mu_g) = \left\{ \psi: \Sigma \to \mathbb{C} \ \middle|\  \int_{\Sigma} |\psi(u,v)|^2 d\mu_g < \infty \right\}$$

dotado del producto interno autoadjunto:

$$\langle \phi, \psi \rangle_{\mathcal{H}} = \frac{1}{2} \int_{0}^{\infty} \!\! du \int_{-\infty}^{\infty} \!\! dv \, \sqrt{Q(u,v)} \, \overline{\phi(u,v)} \psi(u,v)$$

---

### 1.2. Simetría Discreta $\mathbb{Z}_2$ y Descomposición Espectral

La geometría de $\Sigma$ posee una simetría discreta invariante respecto al eje horizontal $v = 0$.

#### Definición 1.3 (Automorfismo de Reflexión y Operador de Paridad)
Sea $R: \Sigma \to \Sigma$ la isometría involutiva dada por $R(u,v) = (u,-v)$. La acción inducida sobre las funciones del espacio de Hilbert $\mathcal{H}$ define el operador de paridad $T_R: \mathcal{H} \to \mathcal{H}$:

$$(T_R \psi)(u,v) = \psi(u,-v)$$

Puesto que $R$ preserva el tensor métrico ($Q(u,-v) = Q(u,v)$), el operador $T_R$ es unitario y autoadjunto:

$$T_R^\dagger = T_R = T_R^{-1}, \quad T_R^2 = I$$

#### Teorema 1.1 (Descomposición en Suma Directa Ortogonal)
*El espacio de Hilbert $\mathcal{H}$ se descompone de forma unívoca en la suma directa ortogonal de dos subespacios invariantes bajo $T_R$:*

$$\mathcal{H} = \mathcal{H}_+ \oplus \mathcal{H}_-$$

*donde los subespacios de paridad simétrica ($\mathcal{H}_+$) e antisimétrica ($\mathcal{H}_-$) están definidos por:*

$$\mathcal{H}_\pm = \{ \psi \in \mathcal{H} : T_R \psi = \pm \psi \}$$

#### Corolario 1.1 (Condición de Frontera Interna de Dirichlet emergente)
*Para toda función escalar diferenciable $\psi \in \mathcal{H}_- \cap C^1(\Sigma)$, la antisimetría exige que $\psi(u,-v) = -\psi(u,v)$. Evaluando en la subvariedad central $\gamma_0 = \{ (u,0) : u \ge 0 \}$, se satisface idénticamente la condición de Dirichlet:*

$$\psi(u,0) = 0 \quad \forall u \ge 0$$

---

### 1.3. Deducción del Operador de Laplace–Beltrami

El operador diferencial fundamental de la variedad es el operador de Laplace–Beltrami $\Delta_g = \operatorname{div}_g \circ \nabla$, cuya expresión intrínseca actuando sobre funciones $C^2(\Sigma)$ se define como:

$$\Delta_g \psi = \frac{1}{\sqrt{\det g}} \partial_i \left( \sqrt{\det g} \, g^{ij} \partial_j \psi \right)$$

#### Lema 1.1 (Forma Expandida del Laplaciano)
*En las coordenadas natales $(u,v)$, el operador $\Delta_g$ adopta la forma diferencial explícita:*

$$\Delta_g = \frac{4}{Q(u,v)} \frac{\partial^2}{\partial u^2} - \frac{16 a^2 u}{Q(u,v)^2} \frac{\partial}{\partial u} + \frac{\partial^2}{\partial v^2} + \frac{v}{Q(u,v)} \frac{\partial}{\partial v}$$

#### Demostración
Expandimos el operador según sus componentes cartesianas acopladas:

$$\Delta_g \psi = \frac{1}{\frac{1}{2}\sqrt{Q}} \left[ \partial_u \left( \frac{1}{2}\sqrt{Q} \, g^{uu} \partial_u \psi \right) + \partial_v \left( \frac{1}{2}\sqrt{Q} \, g^{vv} \partial_v \psi \right) \right]$$

Sustituyendo los valores de $g^{uu} = \frac{4}{Q}$ y $g^{vv} = 1$:

$$\Delta_g \psi = \frac{2}{\sqrt{Q}} \left[ \partial_u \left( \frac{2}{\sqrt{Q}} \partial_u \psi \right) + \partial_v \left( \frac{\sqrt{Q}}{2} \partial_v \psi \right) \right]$$

Desarrollando los términos por la regla del producto para la primera derivada:

1. **Componente longitudinal ($u$):**
$$\partial_u \left( Q^{-1/2} \partial_u \psi \right) = Q^{-1/2} \partial_u^2 \psi + \left( \partial_u Q^{-1/2} \right) \partial_u \psi = Q^{-1/2} \partial_u^2 \psi - \frac{1}{2} Q^{-3/2} (\partial_u Q) \partial_u \psi$$

Como $\partial_u Q(u,v) = \partial_u (4a^2(1+u^2) + v^2) = 8a^2 u$:

$$\partial_u \left( Q^{-1/2} \partial_u \psi \right) = Q^{-1/2} \partial_u^2 \psi - \frac{4a^2 u}{Q^{3/2}} \partial_u \psi$$

Multiplicando por la constante $\frac{4}{\sqrt{Q}}$ exterior:

$$\frac{4}{\sqrt{Q}} \left( Q^{-1/2} \partial_u^2 \psi - \frac{4a^2 u}{Q^{3/2}} \partial_u \psi \right) = \frac{4}{Q} \partial_u^2 \psi - \frac{16a^2 u}{Q^2} \partial_u \psi$$

2. **Componente transversal ($v$):**
$$\partial_v \left( \sqrt{Q} \partial_v \psi \right) = \sqrt{Q} \partial_v^2 \psi + (\partial_v \sqrt{Q}) \partial_v \psi = \sqrt{Q} \partial_v^2 \psi + \frac{\partial_v Q}{2\sqrt{Q}} \partial_v \psi$$

Como $\partial_v Q(u,v) = 2v$:

$$\partial_v \left( \sqrt{Q} \partial_v \psi \right) = \sqrt{Q} \partial_v^2 \psi + \frac{v}{\sqrt{Q}} \partial_v \psi$$

Multiplicando por el factor $\frac{1}{\sqrt{Q}}$ exterior:

$$\frac{1}{\sqrt{Q}} \left( \sqrt{Q} \partial_v^2 \psi + \frac{v}{\sqrt{Q}} \partial_v \psi \right) = \partial_v^2 \psi + \frac{v}{Q} \partial_v \psi$$

Sumando ambas contribuciones completamos la prueba del Lema 1.1. $\blacksquare$

---

### 1.4. El Teorema de Conjugación Unitaria de Liouville

Para transformar el operador de Laplace–Beltrami en una forma diferencial canónica respecto a la medida plana euclídea $du \, dv$, implementamos una transformación unitaria de peso (Transformación de Liouville multidimensional).

#### Teorema 1.2 (Reducción Canónica de Liouville)
*Existe un isomorfismo unitario único $U: L^2(\Sigma, d\mu_g) \to L^2(\mathbb{R}_+ \times \mathbb{R}, du \, dv)$ tal que el operador $\Delta_g$ es equivalente unitariamente al operador hamiltoniano reescalado:*

$$\widetilde{H} = U \Delta_g U^{-1}$$

*cuya forma diferencial exacta no posee derivadas transversales de primer orden y se escribe:*

$$\widetilde{H} = \frac{4}{Q(u,v)} \frac{\partial^2}{\partial u^2} - \frac{32 a^2 u}{Q(u,v)^2} \frac{\partial}{\partial u} + \frac{\partial^2}{\partial v^2} - V_{\operatorname{eff}}(u,v)$$

*donde $V_{\operatorname{eff}}(u,v)$ es el Potencial Efectivo Geométrico de Manassero.*

#### Demostración

##### Paso 1: Definición del Isomorfismo Isométrico $U$
Deseamos que $U$ preserve la norma escalar de forma estricta entre espacios:

$$\|\Phi\|_{L^2(du \, dv)}^2 = \int_{0}^{\infty} \!\! du \int_{-\infty}^{\infty} \!\! dv \, |\Phi(u,v)|^2 = \int_{0}^{\infty} \!\! du \int_{-\infty}^{\infty} \!\! dv \, \frac{\sqrt{Q(u,v)}}{2} |\psi(u,v)|^2 = \|\psi\|_{\mathcal{H}}^2$$

Para satisfacer esta igualdad término a término en la densidad del integrando, definimos:

$$\Phi(u,v) = (U\psi)(u,v) = 2^{-1/2} Q(u,v)^{1/4} \psi(u,v)$$

$$\psi(u,v) = (U^{-1}\Phi)(u,v) = \sqrt{2} Q(u,v)^{-1/4} \Phi(u,v)$$

El operador simplificado $\widetilde{H}$ actuando sobre $\Phi$ viene dado por la relación:

$$\widetilde{H}\Phi = Q^{1/4} \Delta_g \left( Q^{-1/4} \Phi \right)$$

Descomponemos $\Delta_g = L_u + L_v$, donde:

$$L_u = \frac{4}{Q} \partial_u^2 - \frac{16 a^2 u}{Q^2} \partial_u, \quad L_v = \partial_v^2 + \frac{v}{Q} \partial_v$$

##### Paso 2: Conjugación Exacta del Bloque Transversal $L_v$
Calculamos la acción de $L_v$ sobre $Q^{-1/4} \Phi$:

$$\partial_v \left( Q^{-1/4} \Phi \right) = Q^{-1/4} \partial_v \Phi + \left(\partial_v Q^{-1/4}\right) \Phi = Q^{-1/4} \partial_v \Phi - \frac{v}{2 Q^{5/4}} \Phi$$

Derivando por segunda vez respecto a $v$:

$$\partial_v^2 \left( Q^{-1/4} \Phi \right) = \partial_v \left( Q^{-1/4} \partial_v \Phi - \frac{v}{2 Q^{5/4}} \Phi \right)$$

$$\partial_v^2 \left( Q^{-1/4} \Phi \right) = Q^{-1/4} \partial_v^2 \Phi - \frac{v}{2 Q^{5/4}} \partial_v \Phi - \partial_v \left( \frac{v}{2 Q^{5/4}} \right) \Phi - \frac{v}{2 Q^{5/4}} \partial_v \Phi$$

$$\partial_v^2 \left( Q^{-1/4} \Phi \right) = Q^{-1/4} \partial_v^2 \Phi - \frac{v}{Q^{5/4}} \partial_v \Phi + \left( -\frac{1}{2 Q^{5/4}} + \frac{5 v^2}{4 Q^{9/4}} \right) \Phi$$

Sustituyendo estos resultados dentro del operador $L_v = \partial_v^2 + \frac{v}{Q}\partial_v$:

$$L_v (Q^{-1/4} \Phi) = Q^{-1/4} \partial_v^2 \Phi - \frac{v}{Q^{5/4}} \partial_v \Phi + \left( -\frac{1}{2 Q^{5/4}} + \frac{5v^2}{4 Q^{9/4}} \right) \Phi + \frac{v}{Q} \left( Q^{-1/4} \partial_v \Phi - \frac{v}{2 Q^{5/4}} \Phi \right)$$

Agrupando los términos de primer orden $\partial_v \Phi$:

$$\left( -\frac{v}{Q^{5/4}} + \frac{v}{Q^{5/4}} \right) \partial_v \Phi = 0$$

El término de primer orden se anula exactamente. Multiplicando todo por $Q^{1/4}$:

$$Q^{1/4} L_v (Q^{-1/4} \Phi) = \frac{\partial^2 \Phi}{\partial v^2} - V_v(u,v) \Phi$$

donde el potencial parcial de dirección $v$ resulta ser:

$$V_v(u,v) = \frac{1}{2 Q} - \frac{5v^2}{4 Q^2} + \frac{v^2}{2 Q^2} = \frac{2 Q(u,v) - 3v^2}{4 Q(u,v)^2}$$

##### Paso 3: Conjugación Exacta del Bloque Longitudinal $L_u$
Evaluamos minuciosamente $Q^{1/4} L_u (Q^{-1/4} \Phi)$. Las derivadas parciales del polinomio métrico $Q(u,v)$ con respecto a $u$ son:

$$Q_u = \frac{\partial Q}{\partial u} = 8a^2 u, \quad Q_{uu} = \frac{\partial^2 Q}{\partial u^2} = 8a^2$$

Calculamos la primera derivada longitudinal de la función transformada:

$$\partial_u \left( Q^{-1/4} \Phi \right) = Q^{-1/4} \partial_u \Phi - \frac{1}{4} Q^{-5/4} Q_u \Phi = Q^{-1/4} \partial_u \Phi - \frac{2 a^2 u}{Q^{5/4}} \Phi$$

Calculamos la segunda derivada parcial longitudinal:

$$\partial_u^2 \left( Q^{-1/4} \Phi \right) = \partial_u \left( Q^{-1/4} \partial_u \Phi - \frac{2 a^2 u}{Q^{5/4}} \Phi \right)$$

$$\partial_u^2 \left( Q^{-1/4} \Phi \right) = Q^{-1/4} \partial_u^2 \Phi - \frac{2a^2 u}{Q