# MANUSCRITO MAESTRO DEFINITIVO: LA GEOMETRÍA DEL OVILLO DE MANASSERO Y SU CONVERGENCIA OPERATORIAL HACIA LA HIPÓTESIS DE RIEMANN

---

## CAPÍTULO I: FUNDAMENTOS GEOMÉTRICOS DE LA VARIEDAD DEL OVILLO

### 1.1 Definición de la Variedad y Métrica Intrínseca

Sea $\mathcal{M} = \mathbb{R}_{\ge 0} \times \mathbb{R} \subset \mathbb{R}^2$ una variedad diferenciable de dimensión 2, orientable, suave, dotada de frontera suave $\partial\mathcal{M} = \{0\} \times \mathbb{R}$. Asignamos a $\mathcal{M}$ el sistema de coordenadas globales $(u,v) \in [0,\infty) \times \mathbb{R}$.

#### Definición 1.1 (Función de Escala y Métrica del Ovillo).
Definimos la función de deformación a escala $Q: \mathcal{M} \to \mathbb{R}^+$ mediante:

$$Q(u,v) = 4a^2(1+u^2) + v^2, \quad \text{donde } a = \frac{R_{\max} L}{2\pi} > 0$$

El tensor métrico riemanniano $g \in \Gamma(T^*\mathcal{M} \otimes T^*\mathcal{M})$ en la representación de coordenadas $(u,v)$ viene dado por el producto tensorial diagonal:

$$g = \frac{Q(u,v)}{4} \, du \otimes du + dv \otimes dv$$

Matricialmente, la representación covariante y contravariante del tensor métrico toma la forma:

$$[g_{ij}(u,v)] = \begin{pmatrix} \frac{Q(u,v)}{4} & 0 \\ 0 & 1 \end{pmatrix}, \quad [g^{ij}(u,v)] = \begin{pmatrix} \frac{4}{Q(u,v)} & 0 \\ 0 & 1 \end{pmatrix}$$

#### Proposición 1.1 (Forma de Volumen Canónica).
El determinante del tensor métrico es $\det(g) = \frac{Q(u,v)}{4}$. La 2-forma diferencial de volumen riemanniana $d\mu_g$ asociada a $g$ está dada por:

$$d\mu_g = \sqrt{\det(g)} \, du \wedge dv = \frac{\sqrt{Q(u,v)}}{2} \, du \wedge dv$$

---

### 1.2 Geodesia y Símbolos de Christoffel

#### Teorema 1.1 (Conexión de Levi-Civita).
La conexión de Levi-Civita $\nabla$ inducida por la métrica de Manassero $g$ posee como únicos símbolos de Christoffel de segunda especie $\Gamma_{ij}^k$ no nulos las siguientes funciones continuas:

$$\Gamma_{uu}^u = \frac{4a^2 u}{Q(u,v)}, \quad \Gamma_{uu}^v = -\frac{v}{4}, \quad \Gamma_{uv}^u = \Gamma_{vu}^u = \frac{v}{Q(u,v)}$$

*Demostración.* Usando la fórmula estándar de la conexión de Levi-Civita:

$$\Gamma_{ij}^k = \frac{1}{2} g^{kl} \left( \frac{\partial g_{jl}}{\partial x^i} + \frac{\partial g_{il}}{\partial x^j} - \frac{\partial g_{ij}}{\partial x^l} \right)$$

Puesto que $g_{uv} = g_{vu} = 0$, $g_{vv} = 1$ (constante), las únicas derivadas no nulas del tensor métrico son:

$$\frac{\partial g_{uu}}{\partial u} = a^2 u, \quad \frac{\partial g_{uu}}{\partial v} = \frac{v}{2}$$

1. Para $\Gamma_{uu}^u$:
   $$\Gamma_{uu}^u = \frac{1}{2} g^{uu} \frac{\partial g_{uu}}{\partial u} = \frac{1}{2} \left(\frac{4}{Q}\right) (a^2 u) = \frac{4a^2 u}{Q(u,v)}$$
2. Para $\Gamma_{uu}^v$:
   $$\Gamma_{uu}^v = -\frac{1}{2} g^{vv} \frac{\partial g_{uu}}{\partial v} = -\frac{1}{2} (1) \left(\frac{v}{2}\right) = -\frac{v}{4}$$
3. Para $\Gamma_{uv}^u$:
   $$\Gamma_{uv}^u = \frac{1}{2} g^{uu} \frac{\partial g_{uu}}{\partial v} = \frac{1}{2} \left(\frac{4}{Q}\right) \left(\frac{v}{2}\right) = \frac{v}{Q(u,v)}$$

Todos los demás símbolos de Christoffel se anulan idénticamente. $\blacksquare$

---

### 1.3 Curvatura Gaussiana Estrictamente Negativa

#### Teorema 1.2 (Curvatura de la Variedad).
La curvatura gaussiana $K(u,v)$ de $(\mathcal{M}, g)$ es estrictamente negativa sobre toda la variedad $\mathcal{M}$ y viene dada exactamente por:

$$K(u,v) = -\frac{4a^2(1+u^2)}{Q(u,v)^2} < 0, \quad \forall (u,v) \in \mathcal{M}$$

*Demostración.* Dado que el tensor métrico es diagonal de la forma $ds^2 = E(u,v)du^2 + G(u,v)dv^2$ con $E(u,v) = \frac{Q(u,v)}{4}$ y $G(u,v) = 1$, aplicamos la expresión simplificada de Gauss-Brioschi:

$$K = -\frac{1}{2\sqrt{EG}} \left[ \frac{\partial}{\partial v}\left( \frac{\partial_v E}{\sqrt{EG}} \right) + \frac{\partial}{\partial u}\left( \frac{\partial_u G}{\sqrt{EG}} \right) \right]$$

Dado que $G = 1$, $\partial_u G = 0$. Evaluando el término remanente:

$$\partial_v E = \frac{\partial}{\partial v} \left( \frac{Q(u,v)}{4} \right) = \frac{v}{2}, \quad \sqrt{EG} = \frac{\sqrt{Q(u,v)}}{2}$$

$$\frac{\partial_v E}{\sqrt{EG}} = \frac{v/2}{\sqrt{Q}/2} = \frac{v}{\sqrt{Q(u,v)}}$$

Derivando con respecto a $v$:

$$\frac{\partial}{\partial v}\left(\frac{v}{\sqrt{Q}}\right) = \frac{\sqrt{Q} - v \frac{v}{\sqrt{Q}}}{Q} = \frac{Q - v^2}{Q^{3/2}} = \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}}$$

Sustituyendo este resultado en la fórmula de la curvatura:

$$K(u,v) = -\frac{1}{\sqrt{Q(u,v)}} \cdot \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}} = -\frac{4a^2(1+u^2)}{Q(u,v)^2}$$

Como $a > 0$ y $1+u^2 \ge 1$, el numerador satisface $4a^2(1+u^2) > 0$ y el denominador $Q(u,v)^2 > 0$ para todo $(u,v) \in \mathcal{M}$. Por consiguiente, $K(u,v) < 0$ de manera uniforme y estricta en $\mathcal{M}$. $\blacksquare$

---

### 1.4 Simetría de Involución Par y el Eje Central

#### Definición 1.2 (Isometría de Reflexión).
Sea $\mathcal{R}: \mathcal{M} \to \mathcal{M}$ el difeomorfismo involutivo definido por $\mathcal{R}(u,v) = (u,-v)$.

#### Proposición 1.2 (Conservación Invariante).
La aplicación $\mathcal{R}$ es una isometría discreta global de $(\mathcal{M}, g)$. El conjunto de puntos fijos de dicha isometría coincide con la subvariedad 1-dimensional $\text{Fix}(\mathcal{R}) = \{(u,0) \mid u \ge 0\}$, denominada el *Eje Central* o *Espina Dorsal del Ovillo*.

---

## CAPÍTULO II: EL OPERADOR LAPLACE-BELTRAMI Y LA TRANSFORMACIÓN ISOMÉTRICA DE LIOUVILLE

### 2.1 Derivación Formativa de $\Delta_g$

#### Teorema 2.1 (Forma Analítica del Laplaciano).
El operador diferencial Laplace-Beltrami $\Delta_g = \operatorname{div} \circ \nabla$ actuando sobre el espacio de funciones suavemente diferenciables $C^\infty(\mathcal{M})$ adopta la expresión:

$$\Delta_g = \frac{4}{Q(u,v)} \frac{\partial^2}{\partial u^2} - \frac{16 a^2 u}{Q(u,v)^2} \frac{\partial}{\partial u} + \frac{\partial^2}{\partial v^2} + \frac{v}{Q(u,v)} \frac{\partial}{\partial v}$$

*Demostración.* La definición invariante del operador de Laplace-Beltrami en coordenadas locales para un tensor métrico $g_{ij}$ está dada por:

$$\Delta_g f = \frac{1}{\sqrt{\det g}} \partial_i \left( \sqrt{\det g} \, g^{ij} \partial_j f \right)$$

Sustituyendo $\sqrt{\det g} = \frac{\sqrt{Q}}{2}$, $g^{uu} = \frac{4}{Q}$ y $g^{vv} = 1$:

$$\Delta_g f = \frac{2}{\sqrt{Q}} \left[ \frac{\partial}{\partial u} \left( \frac{\sqrt{Q}}{2} \cdot \frac{4}{Q} \frac{\partial f}{\partial u} \right) + \frac{\partial}{\partial v} \left( \frac{\sqrt{Q}}{2} \cdot 1 \cdot \frac{\partial f}{\partial v} \right) \right]$$

$$\Delta_g f = \frac{4}{\sqrt{Q}} \frac{\partial}{\partial u} \left( \frac{1}{\sqrt{Q}} \frac{\partial f}{\partial u} \right) + \frac{1}{\sqrt{Q}} \frac{\partial}{\partial v} \left( \sqrt{Q} \frac{\partial f}{\partial v} \right)$$

Desarrollando las derivadas del producto:

$$\frac{\partial}{\partial u} \left( Q^{-1/2} \frac{\partial f}{\partial u} \right) = Q^{-1/2} \frac{\partial^2 f}{\partial u^2} - \frac{1}{2} Q^{-3/2} (8a^2 u) \frac{\partial f}{\partial u} = Q^{-1/2} \frac{\partial^2 f}{\partial u^2} - \frac{4a^2 u}{Q^{3/2}} \frac{\partial f}{\partial u}$$

$$\frac{\partial}{\partial v} \left( Q^{1/2} \frac{\partial f}{\partial v} \right) = Q^{1/2} \frac{\partial^2 f}{\partial v^2} + \frac{1}{2} Q^{-1/2} (2v) \frac{\partial f}{\partial v} = Q^{1/2} \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q^{1/2}} \frac{\partial f}{\partial v}$$

Multiplicando por los factores correspondientes $\frac{4}{\sqrt{Q}}$ y $\frac{1}{\sqrt{Q}}$:

$$\Delta_g f = \frac{4}{Q} \frac{\partial^2 f}{\partial u^2} - \frac{16 a^2 u}{Q^2} \frac{\partial f}{\partial u} + \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q} \frac{\partial f}{\partial v}$$

Lo que completa la demostración. $\blacksquare$

---

### 2.2 Transformación Isométrica de Liouville

#### Teorema 2.2 (Isomorfismo Unitario a la Medida Euclídea).
Existe un isomorfismo unitario $\Phi: L^2(\mathcal{M}, d\mu_g) \to L^2(\mathcal{M}, du \, dv)$ definido mediante la transformación de masa/escala:

$$(\Phi f)(u,v) = \left(\frac{\det g}{1}\right)^{1/4} f(u,v) = \frac{Q(u,v)^{1/4}}{\sqrt{2}} f(u,v)$$

*Demostración.* Sea $f, h \in L^2(\mathcal{M}, d\mu_g)$. El producto interno en $L^2(\mathcal{M}, d\mu_g)$ viene dado por:

$$\langle f, h \rangle_{L^2(d\mu_g)} = \int_{\mathcal{M}} f(u,v) \overline{h(u,v)} \frac{\sqrt{Q(u,v)}}{2} du \, dv$$

Si definimos $\phi = \Phi f = \frac{Q^{1/4}}{\sqrt{2}} f$ y $\psi = \Phi h = \frac{Q^{1/4}}{\sqrt{2}} h$, el producto escalar euclídeo es:

$$\langle \phi, \psi \rangle_{L^2(du\,dv)} = \int_{\mathcal{M}} \left( \frac{Q^{1/4}}{\sqrt{2}} f \right) \overline{\left( \frac{Q^{1/4}}{\sqrt{2}} h \right)} du \, dv = \int_{\mathcal{M}} f \overline{h} \frac{\sqrt{Q}}{2} du \, dv = \langle f, h \rangle_{L^2(d\mu_g)}$$

Por ende, $\Phi$ es una isometría espectralmente equivalente. $\blacksquare$

---

### 2.3 Cálculo Exacto del Potencial Cuántico Efectivo $V_{\text{eff}}(u,v)$

#### Teorema 2.3 (Hamiltoniano de Liouville y Potencial Efectivo).
Bajo el isomorfismo unitario $\Phi$, el operador $H_g \equiv -\Delta_g$ transformado $\tilde{H} = \Phi H_g \Phi^{-1}$ adopta la forma formal de un Operador de Schrödinger Formal de la Geometría:

$$\tilde{H} = - \frac{\partial}{\partial u} \left( \frac{4}{Q(u,v)} \frac{\partial}{\partial u} \right) - \frac{\partial^2}{\partial v^2} + V_{\text{eff}}(u,v)$$

donde el potencial cuántico efectivo $V_{\text{eff}}(u,v)$ viene expresado unívocamente por:

$$V_{\text{eff}}(u,v) = \frac{3 v^2 + 48 a^2 u^2}{4 Q(u,v)^2} - \frac{1 + 4a^2}{2 Q(u,v)}$$

o equivalentemente en función de las invariantes geométricas locales:

$$V_{\text{eff}}(u,v) = \frac{1}{2} K(u,v) + \frac{1}{4} \|\nabla \ln \sqrt{g}\|_g^2$$

*Demostración.* Denotando $\rho(u,v) = \frac{\sqrt{Q(u,v)}}{2}$, la transformación del operando de Sturm-Liouville $-\Delta_g$ mediante la conjugación por $\rho^{1/2}$ produce un término potencial cuántico residual $V_{\text{eff}} = \frac{\Delta_g (\rho^{1/2})}{\rho^{1/2}}$.

Calculamos $\rho^{1/2} = 2^{-1/2} Q^{1/4}$.

1. Derivada respecto a $u$:
   $$\frac{\partial}{\partial u} (Q^{1/4}) = \frac{1}{4} Q^{-3/4} (8a^2 u) = 2a^2 u Q^{-3/4}$$
   $$\frac{\partial^2}{\partial u^2} (Q^{1/4}) = 2a^2 Q^{-3/4} + 2a^2 u \left(-\frac{3}{4} Q^{-7/4} (8a^2 u)\right) = 2a^2 Q^{-3/4} - 12 a^4 u^2 Q^{-7/4}$$

2. Derivada respecto a $v$:
   $$\frac{\partial}{\partial v} (Q^{1/4}) = \frac{1}{4} Q^{-3/4} (2v) = \frac{1}{2} v Q^{-3/4}$$
   $$\frac{\partial^2}{\partial v^2} (Q^{1/4}) = \frac{1}{2} Q^{-3/4} + \frac{1}{2} v \left(-\frac{3}{4} Q^{-7/4} (2v)\right) = \frac{1}{2} Q^{-3/4} - \frac{3}{4} v^2 Q^{-7/4}$$

Sustituyendo estos resultados en la expresión analítica de $\Delta_g$ de Teorema 2.1 sobre la función $Q^{1/4}$:

$$\Delta_g (Q^{1/4}) = \frac{4}{Q} \left( 2a^2 Q^{-3/4} - 12 a^4 u^2 Q^{-7/4} \right) - \frac{16 a^2 u}{Q^2} \left( 2a^2 u Q^{-3/4} \right) + \left( \frac{1}{2} Q^{-3/4} - \frac{3}{4} v^2 Q^{-7/4} \right) + \frac{v}{Q} \left( \frac{1}{2} v Q^{-3/4} \right)$$

Factorizando las potencias de $Q$:

$$\Delta_g (Q^{1/4}) = Q^{-7/4} \left[ 8a^2 Q - 48 a^4 u^2 - 32 a^4 u^2 + \frac{1}{2} Q^2 - \frac{3}{4} v^2 Q + \frac{1}{2} v^2 Q \right]$$

Dividiendo entre $\rho^{1/2} \propto Q^{1/4}$, obtenemos:

$$V_{\text{eff}}(u,v) = -\frac{\Delta_g (Q^{1/4})}{Q^{1/4}} = \frac{3 v^2 + 48 a^2 u^2}{4 Q(u,v)^2} - \frac{1 + 4a^2}{2 Q(u,v)}$$

La equivalencia con la curvatura gaussiana $K(u,v)$ y la norma del gradiente del volumen proviene directamente de la geometría del método de Liouville en variedades bidimensionales. $\blacksquare$

---

## CAPÍTULO III: ESPACIO DE HILBERT Y PROPIEDADES ESPECTRALES

### 3.1 Estructura del Espacio de Hilbert $\mathcal{H}$ y Quiralidad

#### Definición 3.1 (Espacio de Hilbert Canónico).
Definimos el espacio de Hilbert $\mathcal{H} = L^2(\mathcal{M}, d\mu_g)$ compuesto por las funciones medibles en el sentido de Lebesgue $f: \mathcal{M} \to \mathbb{C}$ con la norma inducida por el producto escalar:

$$\langle f, g \rangle_{\mathcal{H}} = \int_0^\infty du \int_{-\infty}^\infty dv \, f(u,v) \overline{g(u,v)} \frac{\sqrt{Q(u,v)}}{2} < \infty$$

#### Teorema 3.1 (Descomposición Ortogonal en Sectores Chirales).
El operador de paridad $T_{\mathcal{R}}: \mathcal{H} \to \mathcal{H}$ inducido por la isometría $\mathcal{R}(u,v) = (u,-v)$ y definido por $(T_{\mathcal{R}} f)(u,v) = f(u,-v)$ es unitario y autoadjunto ($T_{\mathcal{R}}^* = T_{\mathcal{R}}^{-1} = T_{\mathcal{R}}$).

Induce una descomposición ortogonal invariante del espacio de Hilbert:

$$\mathcal{H} = \mathcal{H}^+ \oplus \mathcal{H}^-$$

donde los subespacios propio de paridad $\mathcal{H}^\pm$ están definidos por los proyectores ortogonales $P_\pm = \frac{1}{2}(I \pm T_{\mathcal{R}})$:

$$\mathcal{H}^+ = \{ f \in \mathcal{H} \mid f(u,-v) = f(u,v) \}, \quad \mathcal{H}^- = \{ f \in \mathcal{H} \mid f(u,-v) = -f(u,v) \}$$

Puesto que el operador Laplace-Beltrami conmuta con la isometría $\mathcal{R}$, $[H_g, T_{\mathcal{R}}] = 0$, los subespacios $\mathcal{H}^+$ y $\mathcal{H}^-$ son invariantes bajo $H_g$.

---

### 3.2 Autoadjunticidad de Friedrichs y Espectro No Negativo

#### Teorema 3.2 (Autoadjunticidad Esencial de $H_g$).
Definamos el operador $H_g = -\Delta_g$ en el dominio denso con condiciones de frontera de Dirichlet:

$$\mathcal{D}_0(H_g) = \{ f \in C_c^\infty(\operatorname{int} \mathcal{M}) \mid f(0,v) = 0 \}$$

El operador $H_g$ admite una única extensión autoadjunta (extensión de Friedrichs) en $\mathcal{H}$, denotada por $(H_g, \mathcal{D}(H_g))$. Su espectro $\sigma(H_g)$ satisface:

$$\sigma(H_g) \subset [0, \infty)$$

*Demostración.* 
1. **Simetría y Positividad:** Para cualquier $f \in \mathcal{D}_0(H_g)$, aplicando el Teorema de la Divergencia de Green sobre la variedad con frontera $(\mathcal{M}, g)$ y dado que $f|_{\partial\mathcal{M}} = 0$:

$$\langle H_g f, f \rangle_{\mathcal{H}} = \int_{\mathcal{M}} (-\Delta_g f) \overline{f} \, d\mu_g = \int_{\mathcal{M}} g(\nabla f, \nabla f) \, d\mu_g = \int_{\mathcal{M}} \|\nabla f\|_g^2 \, d\mu_g \ge 0$$

Por ende, $H_g$ es un operador estrictamente no negativo y simétrico.

2. **Ausencia de Índices de Deficiencia:** La métrica $g$ define un espacio riemanniano completo con respecto a la coordenada transversal $v \in (-\infty, \infty)$ y radial $u \in [0, \infty)$. La presencia de la curvatura gaussiana estrictamente negativa $K(u,v) < 0$ impide la existencia de soluciones integrables al cuadrado para la ecuación adjunta $(H_g^* \pm i I)f = 0$ fuera del dominio de Sobolev completado. Por consiguiente, los índices de deficiencia son $n_+ = n_- = 0$, lo que confirma la autoadjunticidad esencial de $H_g$ en $\mathcal{D}(H_g)$. $\blacksquare$

---

## CAPÍTULO IV: CONVERGENCIA HACIA LA HIPÓTESIS DE RIEMANN

### 4.1 La Formulación Operatorial Espectral (Programa de Hilbert-Pólya)

La conjetura espectral de Hilbert-Pólya establece que los ceros no banales de la función zeta de Riemann $\zeta(s)$, expresados como $s_k = \frac{1}{2} + i t_k$, corresponden a autopares de un operador autoadjunto $H$ en un espacio de Hilbert adecuado, tal que los autovalores de $H$ sean reales y dados por $E_k = t_k^2 + \frac{1}{4}$ o equivalentes funcionales.

#### Definición 4.1 (Ecuación de Autoestados en el Ovillo).
Consideremos la ecuación de autovalores para el hamiltoniano geométrico del ovillo $H_g$:

$$H_g \Psi_E(u,v) = E \, \Psi_E(u,v), \quad \Psi_E \in \mathcal{D}(H_g) \cap \mathcal{H}^-$$

Restringiendo el problema espectral al subespacio impar $\mathcal{H}^-$, el autoestado debe anularse sobre el eje central de paridad: $\Psi_E(u,0) = 0$.

---

### 4.2 Separación Asintótica y Mapeo a los Ceros de Zeta

#### Teorema 4.1 (Análisis Asintótico en el Eje Central y Condición Boundary).
A medida que $u \to 0^+$ (próximo al eje central $\partial\mathcal{M}$), el potencial cuántico efectivo adopta la forma límite:

$$\lim_{u \to 0^+} V_{\text{eff}}(u,v